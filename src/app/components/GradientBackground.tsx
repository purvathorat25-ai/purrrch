import React from 'react';

export function GradientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated gradient base */}
      <div 
        className="absolute inset-0 animate-gradient opacity-30"
        style={{
          background: 'linear-gradient(135deg, #fdf2f8, #f5f3ff, #fef3c7, #fce7f3, #ede9fe, #fff7ed)',
          backgroundSize: '400% 400%',
        }}
      />

      {/* Floating blob 1 - purple */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-blob" />

      {/* Floating blob 2 - pink */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-pink-300/20 rounded-full blur-3xl animate-blob animation-delay-2000" />

      {/* Floating blob 3 - amber */}
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl animate-blob animation-delay-4000" />

      {/* Subtle noise grain overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
