"use client";

import { CognitiveGame } from "./CognitiveGame";
import { Leaderboard } from "./Leaderboard";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Trophy } from "lucide-react";

export function GamePanel() {
    return (
        <div className="w-[350px] hidden lg:flex flex-col border-l border-zinc-500/20 bg-black/20 backdrop-blur-[0.5px] sticky top-0 h-screen p-6 overflow-y-auto">
            <div className="space-y-8">
                {/* Game Section */}
                <section>
                    <h3 className="text-lg font-bold text-white mb-4 font-headline flex items-center gap-2">
                        <span className="w-2 h-6 bg-orange-500 rounded-full" />
                        Cognitive Test
                    </h3>
                    <CognitiveGame />
                </section>

                {/* Leaderboard Section */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-white font-headline flex items-center gap-2">
                            <Trophy className="w-4 h-4 text-orange-500" />
                            Top Hackers
                        </h3>
                    </div>
                    <Leaderboard />
                </section>

                {/* Ad / Promo Placeholder */}
                <Card className="bg-gradient-to-br from-zinc-900 to-black border-zinc-800">
                    <CardHeader>
                        <CardTitle className="text-white text-md">Hackathon Season</CardTitle>
                        <CardDescription>Join the specific TSEC hackathons coming up next month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="w-full h-24 bg-zinc-800/50 rounded-md border border-zinc-700/50 flex items-center justify-center text-zinc-600 text-xs font-mono">
                            BANNER_AD_SPACE
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
