
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Mail, MessageCircle } from 'lucide-react';
import type { UserProfile } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ChatBox } from '@/app/chat/components/chat-box';

interface HackerCardProps {
  profile: UserProfile;
}

export function HackerCard({ profile }: HackerCardProps) {
  const { user } = useUser();
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Don't show a card for the currently logged-in user
  if (user?.uid === profile.id) {
    return null;
  }
  
  const getChatId = (uid1: string, uid2: string): string => {
    return uid1 < uid2 ? `${uid1}_${uid2}` : `${uid2}_${uid1}`;
  };
  
  const chatId = user ? getChatId(user.uid, profile.id) : '';

  return (
    <div className="p-[1px] relative group overflow-hidden rounded-lg">
      <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 revolving-border"></div>
        <Card className={cn(
            "flex flex-col h-full bg-background transition-all duration-300 ease-in-out relative z-10 rounded-lg",
            "group-hover:bg-background/95"
        )}>
        <CardHeader className="items-center text-center">
            <Avatar className="h-24 w-24 border-2 border-primary/50 group-hover:border-primary transition-colors">
                <AvatarImage src={profile.profilePictureURL} alt={profile.name} data-ai-hint="person portrait" />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <CardTitle className="font-headline text-xl pt-2">{profile.name}</CardTitle>
            <CardDescription>{profile.college} &bull; {profile.year}rd Year</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow space-y-4">
            <div>
                <h4 className="font-semibold text-sm mb-2 text-center">Skills</h4>
                <div className="flex flex-wrap gap-1 justify-center">
                    {profile.skills.slice(0, 4).map((skill) => (
                        <Badge key={skill} variant="secondary" className="bg-primary/10 text-primary border-primary/20">{skill}</Badge>
                    ))}
                    {profile.skills.length > 4 && <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">+{profile.skills.length - 4} more</Badge>}
                </div>
            </div>
             <div>
                <h4 className="font-semibold text-sm mb-2 text-center">Interests</h4>
                <div className="flex flex-wrap gap-1 justify-center">
                    {profile.interests.slice(0, 3).map((interest) => (
                        <Badge key={interest} variant="outline">{interest}</Badge>
                    ))}
                </div>
            </div>
        </CardContent>
        <CardFooter>
            <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
              <DialogTrigger asChild>
                <Button className="w-full font-semibold" disabled={!user}>
                    <MessageCircle className="mr-2" /> Connect
                </Button>
              </DialogTrigger>
              {user && (
                <DialogContent className="sm:max-w-[425px] h-[70vh] flex flex-col">
                  <DialogHeader>
                    <DialogTitle>Chat with {profile.name}</DialogTitle>
                  </DialogHeader>
                  <ChatBox chatId={chatId} currentUser={user} otherUser={profile} />
                </DialogContent>
              )}
            </Dialog>
        </CardFooter>
        </Card>
    </div>
  );
}
