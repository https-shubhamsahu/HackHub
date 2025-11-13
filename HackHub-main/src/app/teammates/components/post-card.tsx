'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUp, ArrowDown, Users, Plus, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { HackathonPost, UserProfile } from '@/lib/types';
import { useUser, useFirestore, useDoc, useMemoFirebase, updateDocumentNonBlocking } from '@/firebase';
import { doc, arrayUnion, arrayRemove } from 'firebase/firestore';

interface PostCardProps {
  post: HackathonPost;
}

const MAX_VISIBLE_AVATARS = 4;

export function PostCard({ post }: PostCardProps) {
  const { user } = useUser();
  const firestore = useFirestore();

  const [vote, setVote] = useState<'up' | 'down' | null>(null);

  const postRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return doc(firestore, 'hackathonPosts', post.id);
  }, [firestore, post.id]);

  const { data: livePost } = useDoc<HackathonPost>(postRef);
  
  const displayPost = livePost || post;
  
  const isInterested = useMemo(() => {
    return user ? displayPost.interestedUserIds.includes(user.uid) : false;
  }, [displayPost.interestedUserIds, user]);

  const handleUpvote = () => {
     if (!postRef) return;
    const newUpvotes = vote === 'up' ? displayPost.upvotes -1 : displayPost.upvotes + 1;
    const newDownvotes = vote === 'down' ? displayPost.downvotes -1 : displayPost.downvotes;
    
    updateDocumentNonBlocking(postRef, {
        upvotes: newUpvotes,
        downvotes: newDownvotes
    });
    setVote(vote === 'up' ? null : 'up');
  };

  const handleDownvote = () => {
    if (!postRef) return;
    const newUpvotes = vote === 'up' ? displayPost.upvotes - 1 : displayPost.upvotes;
    const newDownvotes = vote === 'down' ? displayPost.downvotes - 1 : displayPost.downvotes + 1;
    
    updateDocumentNonBlocking(postRef, {
        upvotes: newUpvotes,
        downvotes: newDownvotes
    });
    setVote(vote === 'down' ? null : 'down');
  };

  const handleInterestToggle = () => {
    if (!user || !postRef) return;
    
    const operation = isInterested ? arrayRemove(user.uid) : arrayUnion(user.uid);
    updateDocumentNonBlocking(postRef, { interestedUserIds: operation });
  };

  return (
    <div className="p-[1px] relative group overflow-hidden rounded-lg">
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 revolving-border"></div>
      <Card className={cn(
        "flex flex-col h-full bg-background transition-all duration-300 ease-in-out relative z-10 rounded-lg",
        "group-hover:bg-background/95"
      )}>
        <CardHeader>
          <div className="flex justify-between items-start gap-4">
            <CardTitle className="font-headline text-xl mb-2">{displayPost.title}</CardTitle>
            <Badge variant="secondary" className="capitalize whitespace-nowrap">{displayPost.domain}</Badge>
          </div>
          <CardDescription>{displayPost.summary}</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
            <div className="flex items-center space-x-2">
                 <p className='text-sm text-muted-foreground'>{displayPost.interestedUserIds.length} interested</p>
            </div>
             <Button 
                variant={isInterested ? "secondary" : "outline"} 
                className="w-full font-semibold"
                onClick={handleInterestToggle}
                disabled={!user}
              >
                {isInterested ? <Check className="mr-2" /> : <Plus className="mr-2" />}
                {isInterested ? "You're Interested" : "I'm Interested"}
              </Button>
        </CardContent>
        <CardFooter className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={handleUpvote} disabled={!user} className={cn("rounded-full", { 'text-primary bg-primary/20': vote === 'up' })}>
              <ArrowUp />
            </Button>
            <span className="font-semibold tabular-nums min-w-[2ch] text-center">{displayPost.upvotes - displayPost.downvotes}</span>
            <Button variant="ghost" size="icon" onClick={handleDownvote} disabled={!user} className={cn("rounded-full", { 'text-muted-foreground bg-secondary': vote === 'down' })}>
              <ArrowDown />
            </Button>
          </div>
          <Button asChild className="font-semibold">
            <Link href={displayPost.registrationLink} target="_blank">
              Register
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
