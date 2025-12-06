"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MessageSquare, ThumbsUp, Share2 } from "lucide-react";

// Mock Data
const mockPosts = [
  {
    id: 1,
    author: {
      name: "Sarah Chen",
      avatar: "https://github.com/shadcn.png",
      role: "Frontend Developer"
    },
    content: "Looking for a backend developer for the upcoming Global Hackathon! We have a great idea for a fintech app. Tech stack: Next.js, Tailwind, and we need someone for Node.js/Express.",
    tags: ["Hackathon", "Team Building", "Fintech"],
    likes: 12,
    comments: 4,
    timestamp: "2 hours ago"
  },
  {
    id: 2,
    author: {
      name: "David Kim",
      avatar: "",
      role: "UI/UX Designer"
    },
    content: "Just finished the design for our new project. Check it out! Feedback appreciated.",
    tags: ["Design", "UI/UX", "Project Showcase"],
    likes: 24,
    comments: 8,
    timestamp: "5 hours ago"
  },
  {
    id: 3,
    author: {
      name: "Emily Davis",
      avatar: "",
      role: "Full Stack Developer"
    },
    content: "Anyone interested in teaming up for an AI hackathon? I have experience with Python and TensorFlow.",
    tags: ["AI", "Machine Learning", "Hackathon"],
    likes: 15,
    comments: 6,
    timestamp: "1 day ago"
  }
];

export default function TeammatesPage() {
  return (
    <div className="container max-w-screen-md py-12 space-y-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-2">
          Community Feed
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Discover hackathons, find teammates, and build something amazing. Browse the feed or post your own project idea.
        </p>
      </div>

      <div className="space-y-6">
        {mockPosts.map((post) => (
          <Card key={post.id}>
            <CardHeader className="flex flex-row items-center gap-4">
              <Avatar>
                <AvatarImage src={post.author.avatar} alt={post.author.name} />
                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-base">{post.author.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{post.author.role} • {post.timestamp}</p>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4">{post.content}</p>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4 flex justify-between">
              <Button variant="ghost" size="sm" className="gap-2">
                <ThumbsUp className="h-4 w-4" /> {post.likes}
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <MessageSquare className="h-4 w-4" /> {post.comments}
              </Button>
              <Button variant="ghost" size="sm" className="gap-2">
                <Share2 className="h-4 w-4" /> Share
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
