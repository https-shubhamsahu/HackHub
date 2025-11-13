'use client';

import React, { useEffect, useCallback, useRef } from 'react';

const symbols = [
  // Mathematical
  '∑', '∫', '√', '∆', 'π', 'θ', 'λ', '≠',
  // English
  'A', 'B', 'C', 'X', 'Z', '>', '<', '{', '}', ';',
  // Hindi
  'क', 'स', 'न', 'र', 'म', 'य', 'श',
  // Japanese
  'あ', 'カ', 'ミ', 'ツ', 'シ', 'メ', 'ソ'
];

export function CursorTrail() {
  const lastMove = useRef(0);
  const throttleDelay = 50; // ms

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const now = Date.now();
    if (now - lastMove.current < throttleDelay) {
      return;
    }
    lastMove.current = now;

    const spark = document.createElement('span');
    spark.className = 'cursor-sparkle';
    
    // Add a random vertical and horizontal offset
    const randomX = (Math.random() - 0.5) * 30;
    const randomY = (Math.random() - 0.5) * 30;

    spark.style.left = `${e.clientX + randomX}px`;
    spark.style.top = `${e.clientY + randomY}px`;
    
    spark.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    
    document.body.appendChild(spark);
    
    // Remove the sparkle after the animation ends
    spark.addEventListener('animationend', () => {
      spark.remove();
    });
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove]);

  return null;
}
