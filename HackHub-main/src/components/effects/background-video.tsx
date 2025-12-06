"use client";

import { usePathname } from "next/navigation";

export function BackgroundVideo() {
    const pathname = usePathname();

    if (pathname === "/") return null;

    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
            <div className="absolute inset-0 opacity-85">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/hackers-bg.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[0.5px]" />
            </div>
        </div>
    );
}
