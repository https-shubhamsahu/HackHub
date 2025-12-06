"use client";

import { useEffect, useState } from "react";

const CHARS = {
    binary: ['0', '1'],
    sanskrit: ['अ', 'उ', 'त्र', 'ऋ', 'क्ष', 'ह', 'ॐ'],
    katakana: ['ｱ', 'ﾂ', 'ﾐ', 'ﾓ', 'ﾛ', 'ﾈ'],
    math: ['π', 'Σ', '∞', 'θ', 'λ', 'Φ', 'β', 'Ω', 'µ', 'τ'],
};

const characters = [
    ...CHARS.binary,
    ...CHARS.sanskrit,
    ...CHARS.katakana,
    ...CHARS.math,
];

interface TextDecryptProps {
    text: string;
    className?: string; // This carries the final color (gray)
}

export function TextDecrypt({ text, className }: TextDecryptProps) {
    const [displayText, setDisplayText] = useState<{ char: string; isSolved: boolean }[]>([]);

    useEffect(() => {
        let iteration = 0;
        const interval = setInterval(() => {
            setDisplayText(
                text.split("").map((letter, index) => {
                    if (index < iteration) {
                        return { char: text[index], isSolved: true };
                    }
                    return {
                        char: characters[Math.floor(Math.random() * characters.length)],
                        isSolved: false
                    };
                })
            );

            if (iteration >= text.length) {
                clearInterval(interval);
            }

            iteration += 1; // Turbo speed: 1 char per frame (30ms)
        }, 30);

        return () => clearInterval(interval);
    }, [text]);

    return (
        <span className={className}>
            {displayText.map((item, i) => (
                <span
                    key={i}
                    className={
                        item.isSolved
                            ? "" // Inherit passed className color (original text color)
                            : "text-orange-500 font-mono shadow-[0_0_5px_rgba(249,115,22,0.5)]" // Neon Orange for cycling chars
                    }
                >
                    {item.char}
                </span>
            ))}
        </span>
    );
}
