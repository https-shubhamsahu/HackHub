
'use client';

import { useState, useMemo, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, ArrowUp, Clock, Plus, Loader2 } from 'lucide-react';
import { PostCard } from './post-card';
import type { HackathonPost } from '@/lib/types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { PostForm } from './post-form';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';

type SortOption = 'recent' | 'top';

export function PostFeed() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOption, setSortOption] = useState<SortOption>('recent');
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const firestore = useFirestore();

  const postsCollectionRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, 'hackathonPosts');
  }, [firestore]);

  const postsQuery = useMemoFirebase(() => {
    if (!postsCollectionRef) return null;
    if (sortOption === 'top') {
      // Note: Firestore requires a composite index for this query.
      // You'll need to create one in your Firebase console.
      return query(postsCollectionRef, orderBy('upvotes', 'desc'));
    }
    return query(postsCollectionRef, orderBy('deadline', 'desc'));
  }, [postsCollectionRef, sortOption]);

  const { data: hackathonPosts, isLoading } = useCollection<HackathonPost>(postsQuery);

  const sortedAndFilteredPosts = useMemo(() => {
    if (!hackathonPosts) return [];
    
    let posts: HackathonPost[] = hackathonPosts.map(p => ({
      ...p,
      deadline: (p.deadline as Timestamp)?.toDate()
    }));

    // Sorting is now handled by the Firestore query, but we keep client-side filtering
    if (searchTerm) {
      const lowercasedSearchTerm = searchTerm.toLowerCase();
      posts = posts.filter(post => 
        post.title.toLowerCase().includes(lowercasedSearchTerm) ||
        post.summary.toLowerCase().includes(lowercasedSearchTerm) ||
        post.domain.toLowerCase().includes(lowercasedSearchTerm)
      );
    }

    return posts;
  }, [searchTerm, hackathonPosts]);


  const handlePostCreated = () => {
    setIsFormOpen(false);
  }

  const PostProjectButton = () => (
     <Button size="lg" className="font-semibold" onClick={() => setIsFormOpen(true)}>
        <Plus className="mr-2" />
        POST
    </Button>
  );

  return (
    <div className="space-y-8">
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent className="max-h-[90vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Post a New Project or Idea</DialogTitle>
                </DialogHeader>
                <div className='overflow-y-auto'>
                    <PostForm onPostCreated={handlePostCreated} />
                </div>
            </DialogContent>

            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search by name, domain, or keyword..."
                    className="pl-10 text-base h-12"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                </div>
                <div className="flex items-center gap-4">
                <Select value={sortOption} onValueChange={(value: SortOption) => setSortOption(value)}>
                    <SelectTrigger className="w-full md:w-[180px] h-12 text-base">
                    <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="recent">
                        <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" /> Most Recent
                        </div>
                    </SelectItem>
                    <SelectItem value="top">
                        <div className="flex items-center gap-2">
                        <ArrowUp className="h-4 w-4" /> Top Upvoted
                        </div>
                    </SelectItem>
                    </SelectContent>
                </Select>
                <div className='hidden md:flex'>
                    <PostProjectButton />
                </div>
                </div>
            </div>

            {isLoading ? (
               <div className="text-center py-16 text-muted-foreground">
                    <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
                    <p className="text-lg mt-4">Loading posts...</p>
                </div>
            ) : sortedAndFilteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedAndFilteredPosts.map((post) => (
                    <PostCard key={post.id} post={post} />
                ))}
                </div>
            ) : (
                <div className="text-center py-16 text-muted-foreground border-2 border-dashed border-border rounded-lg">
                <p className="text-lg font-semibold">No posts found.</p>
                <p>Try adjusting your search or be the first to post!</p>
                <div className='mt-6'>
                    <PostProjectButton />
                </div>
                </div>
            )}
            <div className='md:hidden flex justify-center'>
                <PostProjectButton />
            </div>
        </Dialog>
    </div>
  );
}
