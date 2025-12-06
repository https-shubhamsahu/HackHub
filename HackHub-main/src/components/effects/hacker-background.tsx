"use client";

import React, { useEffect, useRef } from 'react';

const CHARS = {
    binary: ['0', '1'],
    sanskrit: ['अ', 'उ', 'त्र', 'ऋ', 'क्ष', 'ह', 'ॐ'],
    katakana: ['ｱ', 'ﾂ', 'ﾐ', 'ﾓ', 'ﾛ', 'ﾈ'],
    math: ['π', 'Σ', '∞', 'θ', 'λ', 'Φ', 'β', 'Ω', 'µ', 'τ'],
};

const ALL_CHARS = [
    ...CHARS.binary,
    ...CHARS.sanskrit,
    ...CHARS.katakana,
    ...CHARS.math,
];

interface Point {
    x: number;
    y: number;
    originX: number;
    originY: number;
    vx: number;
    vy: number;
    char: string;
}

export const HackerBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: -1000, y: -1000 });
    const pointsRef = useRef<Point[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        const fontSize = 16;
        const spacing = 20;
        const pointerRadius = 200; // Increased radius for smoother falloff
        const springStrength = 0.05; // Reduced for smoother, less snappy return
        const friction = 0.90; // Increased friction for smoother movement

        const init = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;

            const cols = Math.ceil(canvas.width / spacing);
            const rows = Math.ceil(canvas.height / spacing);

            pointsRef.current = [];

            for (let i = 0; i < cols; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * spacing;
                    const y = j * spacing;
                    pointsRef.current.push({
                        x,
                        y,
                        originX: x,
                        originY: y,
                        vx: 0,
                        vy: 0,
                        char: ALL_CHARS[Math.floor(Math.random() * ALL_CHARS.length)],
                    });
                }
            }
        };

        const update = () => {
            ctx.fillStyle = '#000000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            ctx.font = `${fontSize}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            pointsRef.current.forEach((point) => {
                // Physics
                const dx = mouseRef.current.x - point.x;
                const dy = mouseRef.current.y - point.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // Interaction
                if (distance < pointerRadius) {
                    const angle = Math.atan2(dy, dx);

                    // Repulsion zone (inner circle) - prevents clutter
                    if (distance < 50) {
                        const repulsionForce = (50 - distance) / 50;
                        point.vx -= Math.cos(angle) * repulsionForce * 2;
                        point.vy -= Math.sin(angle) * repulsionForce * 2;
                    }
                    // Attraction zone (outer circle) - creates the "pull"
                    else {
                        const attractionForce = (pointerRadius - distance) / pointerRadius;
                        // Much gentler pull
                        point.vx += Math.cos(angle) * attractionForce * 0.5;
                        point.vy += Math.sin(angle) * attractionForce * 0.5;
                    }
                }

                // Spring back to origin
                const ox = point.originX - point.x;
                const oy = point.originY - point.y;

                point.vx += ox * springStrength;
                point.vy += oy * springStrength;

                // Friction
                point.vx *= friction;
                point.vy *= friction;

                // Update position
                point.x += point.vx;
                point.y += point.vy;

                // Rendering
                let opacity = 0.05;
                let color = '#333';
                let glow = 0;

                if (distance < pointerRadius) {
                    const intensity = 1 - (distance / pointerRadius);
                    opacity = 0.05 + (intensity * 0.95);

                    // Neon Orange with bloom
                    color = `rgba(255, 95, 31, ${opacity})`;
                    glow = intensity * 15; // Increased glow slightly
                } else {
                    color = `rgba(20, 20, 20, ${opacity})`;
                }

                ctx.shadowBlur = glow;
                ctx.shadowColor = '#FF5F1F';
                ctx.fillStyle = color;
                ctx.fillText(point.char, point.x, point.y);
                ctx.shadowBlur = 0;
            });

            animationFrameId = requestAnimationFrame(update);
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };

        const handleResize = () => {
            init();
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('resize', handleResize);

        init();
        update();

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 z-[-1] bg-black/40 pointer-events-none"
        />
    );
};
