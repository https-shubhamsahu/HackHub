"use client";

import React from 'react';
import Image from 'next/image';
import logo from '@/components/icons/logo.png';

export function LoadingOverlay({ isLoading }: { isLoading: boolean }) {
    if (!isLoading) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="relative flex flex-col items-center">
                {/* Neon Glow Effect */}
                <div className="absolute inset-0 bg-orange-500/20 blur-3xl rounded-full animate-pulse" />

                {/* Flying Animation Container */}
                <div className="relative animate-bounce duration-1000">
                    <div className="animate-[wiggle_0.2s_ease-in-out_infinite]">
                        <Image
                            src={logo}
                            alt="Loading..."
                            width={80}
                            height={80}
                            className="drop-shadow-[0_0_15px_rgba(249,115,22,0.8)]"
                        />
                    </div>
                </div>

                {/* Loading Text */}
                <div className="mt-8 font-mono text-orange-500 text-xl animate-pulse">
                    INITIALIZING_SYSTEM...
                </div>

                <style jsx global>{`
          @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
          }
        `}</style>
            </div>
        </div>
    );
}
