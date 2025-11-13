
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";
import { PostFeed } from "./components/post-feed";
import { TeammateFinder } from "./components/teammate-finder";
import { Separator } from "@/components/ui/separator";

export default function TeammatesPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="container max-w-screen-md py-12 flex items-center justify-center min-h-[calc(100vh-8rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container max-w-screen-2xl py-12 space-y-12">
      <div>
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
            AI Teammate Finder
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Describe yourself or your ideal teammate and let our AI find the perfect match for you.
            </p>
        </div>
        <TeammateFinder />
      </div>

      <Separator />

      <div>
        <div className="text-center mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
            Community Feed
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover hackathons, find teammates, and build something amazing. Browse the feed or post your own project idea.
            </p>
        </div>
        <PostFeed />
      </div>
    </div>
  );
}
