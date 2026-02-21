import React, { useMemo } from 'react';

const pawEmojis = ['🐾', '🐱', '😺', '🐈', '✨', '💜', '🐾', '😻', '🐾', '💫'];

interface Paw {
  id: number;
  emoji: string;
  left: string;
  delay: string;
  duration: string;
  size: string;
}

export function FloatingPaws() {
  const paws = useMemo<Paw[]>(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      emoji: pawEmojis[i % pawEmojis.length],
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${8 + Math.random() * 12}s`,
      size: `${14 + Math.random() * 20}px`,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {paws.map((paw) => (
        <div
          key={paw.id}
          className="absolute animate-float-up"
          style={{
            left: paw.left,
            animationDelay: paw.delay,
            animationDuration: paw.duration,
            fontSize: paw.size,
            bottom: '-40px',
          }}
        >
          {paw.emoji}
        </div>
      ))}
    </div>
  );
}
