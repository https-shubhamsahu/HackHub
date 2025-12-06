"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Zap, Activity, Users, Hash } from "lucide-react";

// Mock Active Users with IQ scores
const activeUsers = [
    { id: 1, name: "Sarah Chen", iq: 142, status: "online", avatar: "https://github.com/shadcn.png" },
    { id: 2, name: "Mike Ross", iq: 135, status: "idle", avatar: "" },
    { id: 3, name: "Jessica P", iq: 156, status: "dnd", avatar: "" },
    { id: 4, name: "Harvey S", iq: 128, status: "online", avatar: "" },
    { id: 5, name: "Donna P", iq: 145, status: "online", avatar: "" },
];

export function Sidebar() {
    return (
        <div className="w-[300px] hidden md:flex flex-col border-r border-zinc-500/20 bg-black/20 backdrop-blur-[0.5px] sticky top-0 h-screen p-4">

            {/* Search / Header Placeholder */}
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-4 px-2">
                    <Zap className="text-orange-500 w-6 h-6 fill-orange-500/20" />
                    <h1 className="font-headline font-bold text-2xl text-white tracking-tight">TarmiTe</h1>
                </div>
                <div className="bg-zinc-900/50 rounded-full px-4 py-2 text-zinc-500 text-sm border border-zinc-800">
                    Search Hackers...
                </div>
            </div>

            {/* Navigation */}
            <div className="space-y-1 mb-8">
                <Button variant="ghost" className="w-full justify-start text-white bg-zinc-900/50 font-bold">
                    <Hash className="w-4 h-4 mr-3" /> Feed
                </Button>
                <Button variant="ghost" className="w-full justify-start text-zinc-400 hover:text-white hover:bg-zinc-900/30">
                    <Users className="w-4 h-4 mr-3" /> Connect
                </Button>
                <Button variant="ghost" className="w-full justify-start text-zinc-400 hover:text-white hover:bg-zinc-900/30">
                    <Activity className="w-4 h-4 mr-3" /> Trends
                </Button>
            </div>

            {/* Active Users */}
            <div className="flex-1 overflow-auto">
                <h3 className="text-zinc-500 text-xs font-bold uppercase tracking-widest px-2 mb-4">Online - {activeUsers.length}</h3>
                <div className="space-y-2">
                    {activeUsers.map(user => (
                        <div key={user.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-zinc-900/40 cursor-pointer group transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <Avatar className="h-8 w-8 border border-zinc-800">
                                        <AvatarImage src={user.avatar} />
                                        <AvatarFallback className="text-xs bg-zinc-900 text-zinc-500">{user.name[0]}</AvatarFallback>
                                    </Avatar>
                                    <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-black ${user.status === 'online' ? 'bg-green-500' :
                                        user.status === 'idle' ? 'bg-yellow-500' : 'bg-red-500'
                                        }`} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">{user.name}</span>
                                    <span className="text-[10px] text-zinc-600">Frontend Dev</span>
                                </div>
                            </div>

                            <Badge variant="outline" className="bg-black border-orange-500/30 text-orange-500 text-[10px] font-mono px-1">
                                IQ {user.iq}
                            </Badge>
                        </div>
                    ))}
                </div>
            </div>

            {/* Session User */}
            <div className="mt-4 pt-4 border-t border-zinc-900">
                <div className="flex items-center gap-3 p-2 hover:bg-zinc-900/40 rounded-lg cursor-pointer">
                    <Avatar className="h-9 w-9 border border-zinc-800">
                        <AvatarFallback className="bg-orange-500/10 text-orange-500">ME</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">GuestUser</span>
                        <span className="text-xs text-zinc-500">View Profile</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
