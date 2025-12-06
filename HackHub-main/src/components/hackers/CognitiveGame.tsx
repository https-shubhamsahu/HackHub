"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, BrainCircuit } from "lucide-react";
import { saveGameScore } from '@/app/hackers/actions';

type GameState = 'idle' | 'playing' | 'gameover';
type Shape = 'circle' | 'square' | 'triangle';

export function CognitiveGame() {
    const [gameState, setGameState] = useState<GameState>('idle');
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30); // 30 seconds round
    const [currentShape, setCurrentShape] = useState<Shape>('circle');
    const [targetShape, setTargetShape] = useState<Shape>('circle');

    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number>(0);

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    const startGame = () => {
        setGameState('playing');
        setScore(0);
        setTimeLeft(30);
        nextRound();

        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    endGame();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const endGame = async () => {
        if (timerRef.current) clearInterval(timerRef.current);
        setGameState('gameover');
        if (score > 0) {
            await saveGameScore(score);
        }
    };

    const nextRound = () => {
        const shapes: Shape[] = ['circle', 'square', 'triangle'];
        const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
        const randomTarget = shapes[Math.floor(Math.random() * shapes.length)];

        setCurrentShape(randomShape);
        setTargetShape(randomTarget);
        startTimeRef.current = Date.now();
    };

    const handleInput = (match: boolean) => {
        if (gameState !== 'playing') return;

        const isMatch = currentShape === targetShape;
        const isCorrect = match === isMatch;

        if (isCorrect) {
            const timeTaken = Date.now() - startTimeRef.current;
            const speedBonus = Math.max(0, 1000 - timeTaken);
            setScore(prev => prev + 100 + Math.floor(speedBonus / 10));
        } else {
            setScore(prev => Math.max(0, prev - 50));
        }

        nextRound();
    };

    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            {/* Ambient Glow */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-50" />

            {gameState === 'idle' && (
                <div className="text-center z-10 space-y-6">
                    <div className="bg-orange-500/10 p-4 rounded-full inline-block mb-2">
                        <BrainCircuit className="w-12 h-12 text-orange-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-white tracking-tighter">NEURAL LINK</h2>
                    <p className="text-zinc-400 max-w-xs mx-auto text-sm">
                        Test your cognitive latency. Match patterns instantly.
                    </p>
                    <Button
                        onClick={startGame}
                        className="bg-orange-600 hover:bg-orange-500 text-white font-mono px-8 py-6 text-lg rounded-none border border-orange-400/50 shadow-[0_0_15px_rgba(249,115,22,0.3)] transition-all hover:scale-105"
                    >
                        <Play className="w-5 h-5 mr-2" /> INITIALIZE
                    </Button>
                </div>
            )}

            {gameState === 'playing' && (
                <div className="w-full flex flex-col items-center z-10">
                    <div className="flex justify-between w-full mb-8 text-mono font-bold">
                        <div className="text-zinc-500">TIME: <span className="text-white">{timeLeft}s</span></div>
                        <div className="text-zinc-500">SCORE: <span className="text-orange-500">{score}</span></div>
                    </div>

                    <div className="flex gap-8 mb-12 items-center">
                        {/* Target Shape */}
                        <div className="flex flex-col items-center">
                            <span className="text-xs text-zinc-600 mb-2 uppercase tracking-widest">Target</span>
                            <div className={`w-24 h-24 border-4 ${targetShape === 'circle' ? 'rounded-full' : targetShape === 'square' ? 'rounded-none' : 'clip-triangle'} border-zinc-700 flex items-center justify-center`}>
                                <div className={`w-3 h-3 bg-zinc-700 ${targetShape === 'circle' ? 'rounded-full' : ''}`} />
                            </div>
                        </div>

                        <div className="text-zinc-800 font-bold text-2xl">VS</div>

                        {/* Current Shape */}
                        <div className="flex flex-col items-center animate-in zoom-in duration-100">
                            <span className="text-xs text-zinc-600 mb-2 uppercase tracking-widest">Current</span>
                            <div className={`w-24 h-24 ${currentShape === 'circle' ? 'rounded-full' : currentShape === 'square' ? 'rounded-none' : 'clip-triangle'} bg-white shadow-[0_0_20px_rgba(255,255,255,0.2)]`} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                        <Button
                            onClick={() => handleInput(false)}
                            className="bg-zinc-950 hover:bg-red-900/20 hover:text-red-500 border border-zinc-800 h-16 text-lg tracking-widest"
                        >
                            MISMATCH
                        </Button>
                        <Button
                            onClick={() => handleInput(true)}
                            className="bg-zinc-950 hover:bg-green-900/20 hover:text-green-500 border border-zinc-800 h-16 text-lg tracking-widest"
                        >
                            MATCH
                        </Button>
                    </div>
                </div>
            )}

            {gameState === 'gameover' && (
                <div className="text-center z-10 space-y-6 animate-in fade-in zoom-in duration-300">
                    <h2 className="text-4xl font-bold text-white mb-2">SEQUENCE ENDED</h2>
                    <div className="text-6xl font-black text-orange-500 drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">
                        {score}
                    </div>
                    <p className="text-zinc-500 font-mono">NEURAL CAPACITY: CALCULATED</p>
                    <p className="text-xs text-zinc-600">Score uploaded to neural net.</p>

                    <Button
                        onClick={startGame}
                        variant="outline"
                        className="mt-6 border-zinc-700 hover:bg-zinc-800 text-white font-mono"
                    >
                        <RotateCcw className="w-4 h-4 mr-2" /> REBOOT SYSTEM
                    </Button>
                </div>
            )}

            {/* CSS for Triangle */}
            <style jsx>{`
        .clip-triangle {
            clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
      `}</style>
        </div>
    );
}
