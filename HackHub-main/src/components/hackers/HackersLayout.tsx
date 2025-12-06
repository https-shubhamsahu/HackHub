"use client";

import { Sidebar } from "./Sidebar";
import { Feed } from "./Feed";
import { GamePanel } from "./GamePanel";

export function HackersLayout() {
    return (
        <div className="min-h-screen bg-transparent text-zinc-100 font-sans flex justify-center relative overflow-hidden">
            <div className="flex w-full max-w-[1300px] relative z-10">
                {/* Left Sidebar */}
                <Sidebar />

                {/* Middle Feed */}
                {/* Middle Feed */}
                <main className="flex-1 max-w-[600px] border-r border-zinc-500/20 bg-transparent backdrop-blur-md">
                    <Feed />
                </main>

                {/* Right Game Panel */}
                <GamePanel />
            </div>
        </div>
    );
}
