import React from 'react';
import { motion } from 'motion/react';
import { FloatingCard } from '@/app/components/ui/FloatingCard';

const benefits = [
  {
    emoji: '🛡️',
    title: 'Scratch-Proof',
    description: 'Built with reinforced wood and premium sisal rope. Your cat can go full beast mode.',
    gradient: 'from-violet-500 to-purple-600',
    bgGradient: 'from-violet-50 to-purple-50',
  },
  {
    emoji: '🔧',
    title: '5-Min Setup',
    description: 'So easy to assemble, even your cat could do it. (They won\'t, but they could.)',
    gradient: 'from-fuchsia-500 to-pink-600',
    bgGradient: 'from-fuchsia-50 to-pink-50',
  },
  {
    emoji: '✨',
    title: 'Insta-Worthy',
    description: 'Modern aesthetics that make your home look like a cat palace. As it should be.',
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-50 to-orange-50',
  },
  {
    emoji: '😻',
    title: 'Cat Tested',
    description: 'Approved by real cats for maximum comfort, playability, and world domination planning.',
    gradient: 'from-emerald-500 to-teal-500',
    bgGradient: 'from-emerald-50 to-teal-50',
  },
];

export function Benefits() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-purple-50/30 to-white" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 max-w-2xl mx-auto"
        >
          <motion.span
            className="text-5xl block mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            🐱
          </motion.span>
          <h2 className="text-4xl md:text-5xl text-purple-950 mb-6 tracking-tight" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
            Why choose <span className="bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent italic">Purrch?</span>
          </h2>
          <p className="text-purple-600/70 text-lg" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Because your cat deserves better than that dusty old box.
            <br />
            <span className="text-sm italic">(Although they&apos;ll probably still love the box too.)</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
            >
              <FloatingCard depth={6}>
                <div className={`p-7 rounded-3xl bg-gradient-to-br ${benefit.bgGradient} hover:shadow-xl transition-all duration-500 group cursor-default border border-white/80 h-full`}>
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg text-3xl`}
                  >
                    {benefit.emoji}
                  </motion.div>
                  <h3 className="text-xl text-purple-900 mb-3" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>{benefit.title}</h3>
                  <p className="text-purple-700/60 leading-relaxed text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    {benefit.description}
                  </p>
                </div>
              </FloatingCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
