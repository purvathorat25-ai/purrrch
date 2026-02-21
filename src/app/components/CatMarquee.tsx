import React from 'react';

const items = [
  '🐾 Purr-fect Design',
  '😻 Cat Approved',
  '✨ Meow-velous Quality',
  '🏠 Fur-niture Goals',
  '💜 Hiss-terically Good',
  '🐱 Claw-some Craftsmanship',
  '🎀 Whisker-Worthy',
  '⭐ Paw-sitively Elegant',
];

export function CatMarquee() {
  return (
    <div className="py-6 bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-600 overflow-hidden relative">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="text-white/90 mx-8 text-lg inline-block"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
