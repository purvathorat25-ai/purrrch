import React from 'react';
import { motion } from 'motion/react';
import { MagnetButton } from '@/app/components/ui/MagnetButton';

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-gradient-to-br from-purple-950 via-purple-900 to-fuchsia-950 text-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'radial-gradient(rgba(168,85,247,0.5) 1px, transparent 1px)', backgroundSize: '30px 30px' }}
      />

      {/* Floating decorative emojis */}
      <motion.div
        className="absolute top-10 right-[10%] text-4xl opacity-20"
        animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        🐾
      </motion.div>
      <motion.div
        className="absolute bottom-10 left-[15%] text-3xl opacity-20"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 4, repeat: Infinity, delay: 1 }}
      >
        💜
      </motion.div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl shadow-purple-950/80 border-4 border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1644087879180-854a40780484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjB0YWJieSUyMGNhdCUyMGhhcHB5fGVufDF8fHx8MTc3MTU4MzY0M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Happy orange cat"
                  className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-xl text-fuchsia-300" style={{ fontFamily: 'Caveat, cursive', fontSize: '24px' }}>
                    &ldquo;They&apos;re not just pets, they&apos;re the CEO of the household.&rdquo; 👑
                  </p>
                </div>
              </div>

              {/* Floating secondary image */}
              <motion.div
                className="absolute -top-6 -right-6 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white/20 -rotate-6 hidden lg:block"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <img
                  src="https://images.unsplash.com/photo-1604550384378-affa9d80d2da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXQlMjBzaXR0aW5nJTIwbG9hZiUyMHBvc2l0aW9uJTIwYWRvcmFibGV8ZW58MXx8fHwxNzcxNTgzNjQwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Cat loaf"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <span className="text-5xl">😺</span>
            <h2 className="text-4xl md:text-5xl leading-tight" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
              More than furniture.
              <br />
              <span className="bg-gradient-to-r from-fuchsia-400 to-amber-300 bg-clip-text text-transparent italic">
                It&apos;s happiness engineered.
              </span>
            </h2>

            <div className="space-y-6 text-purple-200/80 text-lg leading-relaxed" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <p>
                At Purrch, we believe every cat deserves a throne. Traditional cat furniture? Clunky, carpeted eyesores from the 90s. <span className="text-fuchsia-300">We said no more.</span> 🙅‍♂️
              </p>
              <p>
                By combining architectural design with feline behavioral science (yes, that&apos;s a real thing), we create pieces that satisfy your cat&apos;s natural instincts — while making your Instagram feed look immaculate. 📸
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center"
              >
                <h4 className="text-3xl mb-1" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>15k+</h4>
                <p className="text-purple-300/70 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>Happy Cats 😺</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center"
              >
                <h4 className="text-3xl mb-1" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>100%</h4>
                <p className="text-purple-300/70 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>Eco-Friendly 🌱</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10 text-center"
              >
                <h4 className="text-3xl mb-1" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>4.9</h4>
                <p className="text-purple-300/70 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>Star Rating ⭐</p>
              </motion.div>
            </div>

            <MagnetButton
              className="bg-gradient-to-r from-fuchsia-500 to-amber-400 hover:from-fuchsia-600 hover:to-amber-500 text-white px-8 py-4 text-lg shadow-xl shadow-fuchsia-500/20 border-0 mt-4"
            >
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                Read Our Story 📖
              </span>
            </MagnetButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
