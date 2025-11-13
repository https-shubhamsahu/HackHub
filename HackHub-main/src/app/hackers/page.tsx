
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/firebase";
import { Loader2 } from "lucide-react";
import { HackerList } from "./components/hacker-list";
import { UniversalChat } from "./components/universal-chat";

export default function HackersPage() {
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
    <div className="container max-w-screen-2xl py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          Hackers Directory
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Browse the community. Find talented individuals to collaborate with on your next big project.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <HackerList />
        </div>
        <div className="lg:col-span-1">
          <UniversalChat />
        </div>
      </div>
    </div>
  );
}
