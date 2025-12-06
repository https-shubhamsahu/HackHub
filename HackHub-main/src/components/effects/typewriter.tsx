"use client";

import React, { useState, useEffect } from 'react';

interface TypewriterEffectProps {
    text: string;
    speed?: number;
    className?: string;
    cursor?: boolean;
}

export const TypewriterEffect: React.FC<TypewriterEffectProps> = ({
    text,
    speed = 100,
    className = "",
    cursor = true,
}) => {
    const [displayedText, setDisplayedText] = useState("");
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (currentIndex < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText((prev) => prev + text[currentIndex]);
                setCurrentIndex((prev) => prev + 1);
            }, speed);

            return () => clearTimeout(timeout);
        }
    }, [currentIndex, text, speed]);

    return (
        <span className={className}>
            {displayedText}
            {cursor && (
                <span className="animate-cursor-blink border-r-4 border-primary ml-1 h-[0.8em] inline-block align-middle translate-y-[-4px]"></span>
            )}
        </span>
    );
};
