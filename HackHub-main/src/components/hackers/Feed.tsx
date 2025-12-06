"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Post, PostType } from "./Post";
import { Send, Image as ImageIcon, Link as LinkIcon, Smile, Loader2 } from "lucide-react";
import { createPost, getPosts, ServerPost } from "@/app/hackers/actions";
import { useToast } from "@/hooks/use-toast";

export function Feed() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [newPostContent, setNewPostContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isPosting, setIsPosting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const result = await getPosts();
      if (result.success) {
        setPosts(result.data as PostType[]);
      }
    } catch (error) {
      console.error("Failed to load posts", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePost = async () => {
    if (!newPostContent.trim()) return;

    setIsPosting(true);
    try {
      // In a real app we'd get the user name from auth context
      const result = await createPost(newPostContent, "Guest Hacker");

      if (result.success) {
        setNewPostContent("");
        // Refresh posts to show the new one
        await loadPosts();
        toast({
          title: "Posted!",
          description: "Your update is live on the feed.",
        });
      } else {
        throw new Error(result.error);
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to post. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="flex flex-col h-full border-r border-zinc-500/20 bg-black/20 min-h-screen pb-20">
      {/* Header */}
      <div className="p-4 border-b border-zinc-500/20 bg-black/20 backdrop-blur-[0.5px] sticky top-0 z-10">
        <h2 className="text-xl font-bold font-headline text-white">Home</h2>
      </div>

      {/* Composer */}
      <div className="p-4 border-b border-zinc-900">
        <div className="flex gap-4">
          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex-shrink-0" />
          <div className="flex-1">
            <Textarea
              value={newPostContent}
              onChange={(e) => setNewPostContent(e.target.value)}
              placeholder="Terminal status update..."
              className="bg-transparent border-none focus-visible:ring-0 text-lg placeholder:text-zinc-600 resize-none min-h-[50px] p-0"
            />
            <div className="flex justify-between items-center mt-4">
              <div className="flex gap-2 text-orange-500">
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-orange-500/10 hover:text-orange-500 text-orange-500/60">
                  <ImageIcon className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-orange-500/10 hover:text-orange-500 text-orange-500/60">
                  <LinkIcon className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-orange-500/10 hover:text-orange-500 text-orange-500/60">
                  <Smile className="w-4 h-4" />
                </Button>
              </div>
              <Button
                onClick={handlePost}
                disabled={!newPostContent.trim() || isPosting}
                className="bg-orange-600 hover:bg-orange-500 text-white rounded-full px-6 font-bold disabled:opacity-50"
              >
                {isPosting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Post"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      <div className="flex-1">
        {isLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
          </div>
        ) : (
          posts.map(post => (
            <Post key={post.id} post={post} />
          ))
        )}
      </div>
    </div>
  );
}
