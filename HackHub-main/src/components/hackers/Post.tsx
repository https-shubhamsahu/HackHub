"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Share2, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LinkPreview } from "./LinkPreview";

export interface PostType {
    id: string;
    author: {
        name: string;
        avatar: string;
        handle: string;
        iq: number;
    };
    content: string;
    timestamp: string;
    link?: string;
    likes: number;
    comments: number;
}

interface PostProps {
    post: PostType;
}

export function Post({ post }: PostProps) {
    return (
        <div className="p-4 border-b border-zinc-900 hover:bg-zinc-900/20 transition-colors animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="flex gap-4">
                <Avatar className="h-10 w-10 border border-zinc-800 cursor-pointer hover:border-orange-500/50 transition-colors">
                    <AvatarImage src={post.author.avatar} />
                    <AvatarFallback className="bg-zinc-900 text-zinc-500">{post.author.name[0]}</AvatarFallback>
                </Avatar>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-white hover:underline cursor-pointer">{post.author.name}</span>
                            <span className="text-zinc-500 text-sm">@{post.author.handle}</span>
                            <span className="text-zinc-600 text-xs mx-1">·</span>
                            <span className="text-zinc-500 text-s">{post.timestamp}</span>
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-zinc-600 hover:text-zinc-400">
                            <MoreHorizontal className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="text-zinc-300 text-[15px] leading-relaxed whitespace-pre-wrap">
                        {post.content}
                    </div>

                    {post.link && <LinkPreview url={post.link} />}

                    <div className="flex items-center justify-between mt-3 max-w-md">
                        <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-blue-400 hover:bg-blue-500/10 gap-2 px-0 min-w-[60px] justify-start group">
                            <div className="p-2 rounded-full group-hover:bg-blue-500/10">
                                <MessageCircle className="w-4 h-4" />
                            </div>
                            <span>{post.comments}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-pink-500 hover:bg-pink-500/10 gap-2 px-0 min-w-[60px] justify-start group">
                            <div className="p-2 rounded-full group-hover:bg-pink-500/10">
                                <Heart className="w-4 h-4" />
                            </div>
                            <span>{post.likes}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="text-zinc-500 hover:text-green-500 hover:bg-green-500/10 gap-2 px-0 min-w-[60px] justify-start group">
                            <div className="p-2 rounded-full group-hover:bg-green-500/10">
                                <Share2 className="w-4 h-4" />
                            </div>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
