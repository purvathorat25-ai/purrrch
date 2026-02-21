import React from 'react';
import { motion } from 'motion/react';
import { FloatingCard } from '@/app/components/ui/FloatingCard';

const memes = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1605091951455-a56193d6b06e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJwcmlzZWQlMjBjYXQlMjB3aWRlJTIwZXllcyUyMG1lbWV8ZW58MXx8fHwxNzcxNTgzNjQxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    topText: 'WHEN YOUR HUMAN',
    bottomText: 'FINALLY GETS A PURRCH',
    rotation: -3,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1567943556786-6acea6e7f562?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVtcHklMjBjYXQlMjBleHByZXNzaW9uJTIwZnVubnl8ZW58MXx8fHwxNzcxNTgzNjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    topText: 'I HAD A $500 BED',
    bottomText: 'BUT THIS BOX IS BETTER',
    rotation: 2,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1573821464355-61ba60253c2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBzdHJldGNoaW5nJTIweWF3bmluZyUyMGZ1bm55fGVufDF8fHx8MTc3MTU4MzY0MXww&ixlib=rb-4.1.0&q=80&w=1080',
    topText: "ME WHEN I SEE",
    bottomText: "MY NEW CAT TREE ARRIVE",
    rotation: -2,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1768407115163-1f4655e30319?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBzbGVlcGluZyUyMGNvenklMjBibGFua2V0fGVufDF8fHx8MTc3MTQ5MTk4M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    topText: 'DO NOT DISTURB',
    bottomText: 'NAPPING IN MY PURRCH',
    rotation: 3,
  },
];

const catReviews = [
  { name: 'Chairman Meow', rating: 5, text: 'Absolutely purrfect. I knocked everything off it just to test durability. 10/10.', emoji: '😼' },
  { name: 'Sir Whiskers III', rating: 5, text: 'Finally, furniture that matches my sophisticated taste. My human is learning.', emoji: '🎩' },
  { name: 'Princess Fluffbutt', rating: 5, text: 'I pretended to hate it for 3 days, then my human caught me sleeping in it. Our secret.', emoji: '👑' },
  { name: 'Captain Beans', rating: 4, text: "Would give 5 stars but the box it came in was also amazing. Hard to choose.", emoji: '📦' },
];

export function CatMemes() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Fun background */}
      <div className="absolute inset-0 bg-gradient-to-b from-fuchsia-50/50 via-purple-50/30 to-amber-50/50" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-5xl mb-4 block">😹</span>
          <h2 className="text-4xl md:text-5xl text-purple-900 mb-4" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
            The <span className="italic text-fuchsia-600">Meme</span> Gallery
          </h2>
          <p className="text-purple-600/70 text-lg max-w-md mx-auto">
            Because every cat deserves to go viral
          </p>
        </motion.div>

        {/* Meme cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {memes.map((meme, index) => (
            <motion.div
              key={meme.id}
              initial={{ opacity: 0, y: 30, rotate: meme.rotation * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: meme.rotation }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
              className="relative cursor-pointer"
            >
              <FloatingCard depth={8}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-white">
                  <div className="relative aspect-square">
                    <img
                      src={meme.image}
                      alt={meme.bottomText}
                      className="w-full h-full object-cover"
                    />
                    {/* Meme text overlay */}
                    <div className="absolute inset-0 flex flex-col justify-between p-3 pointer-events-none">
                      <p className="text-white text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 'clamp(10px, 2.5vw, 16px)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {meme.topText}
                      </p>
                      <p className="text-white text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700, fontSize: 'clamp(10px, 2.5vw, 16px)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                        {meme.bottomText}
                      </p>
                    </div>
                  </div>
                </div>
              </FloatingCard>
            </motion.div>
          ))}
        </div>

        {/* Cat Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl text-purple-900 mb-2" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
            Reviews by <span className="italic text-fuchsia-600">Actual Cats</span> 🐱
          </h3>
          <p className="text-purple-500/70">Translated from Meow by our team</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {catReviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-lg shadow-purple-100/50 border border-purple-100/50"
            >
              <div className="text-4xl mb-3">{review.emoji}</div>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-amber-400 text-sm">&#9733;</span>
                ))}
                {Array.from({ length: 5 - review.rating }).map((_, i) => (
                  <span key={i} className="text-purple-200 text-sm">&#9733;</span>
                ))}
              </div>
              <p className="text-purple-800/80 text-sm mb-4 italic">"{review.text}"</p>
              <p className="text-purple-900" style={{ fontFamily: 'Caveat, cursive', fontSize: '18px' }}>— {review.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
