"use client";

import { useState, useEffect } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getLeaderboard, ServerScore } from "@/app/hackers/actions";
import { Loader2 } from "lucide-react";

export function Leaderboard() {
    const [scores, setScores] = useState<ServerScore[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            const result = await getLeaderboard();
            if (result.success) {
                setScores(result.data as ServerScore[]);
            }
            setIsLoading(false);
        };
        fetchLeaderboard();

        // Refresh every minute to keep it live
        const interval = setInterval(fetchLeaderboard, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden flex flex-col h-[300px]">
            <div className="bg-zinc-900/50 p-3 border-b border-zinc-800 flex justify-between items-center">
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Global Ranking</span>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            </div>

            <ScrollArea className="flex-1 p-0">
                {isLoading ? (
                    <div className="flex justify-center items-center h-full">
                        <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
                    </div>
                ) : (
                    <div className="divide-y divide-zinc-900/50">
                        {scores.length === 0 ? (
                            <div className="p-4 text-center text-xs text-zinc-500 font-mono">NO DATA RECORDED</div>
                        ) : (
                            scores.map((user, index) => (
                                <div key={user.id || index} className="flex items-center justify-between p-3 hover:bg-zinc-900/30 transition-colors group cursor-pointer">
                                    <div className="flex items-center gap-3">
                                        <span className={`font-mono text-sm w-4 ${index === 0 ? 'text-orange-500' : 'text-zinc-600'}`}>
                                            #{index + 1}
                                        </span>
                                        <Avatar className="h-8 w-8 border border-zinc-800 group-hover:border-orange-500/50 transition-colors">
                                            <AvatarImage src={user.avatar} />
                                            <AvatarFallback className="bg-zinc-900 text-zinc-500 text-xs">
                                                {user.name[0]}
                                            </AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                                            {user.name}
                                        </span>
                                    </div>
                                    <span className="font-mono text-sm text-orange-500/80 group-hover:text-orange-500">
                                        {user.score}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </ScrollArea>
        </div>
    );
}
