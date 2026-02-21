import React from 'react';
import { motion } from 'motion/react';
import { Button } from '@/app/components/ui/button';
import { ArrowRight, Star, Award, TrendingUp } from 'lucide-react';
import { MagnetButton } from '@/app/components/ui/MagnetButton';

export function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Refined background shapes */}
      <div className="absolute top-0 right-0 w-3/4 h-full bg-gradient-to-bl from-purple-50/80 via-fuchsia-50/30 to-transparent rounded-l-[120px] -z-10 hidden md:block" />
      <div className="absolute top-20 left-10 w-40 h-40 bg-purple-100/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-20 right-20 w-56 h-56 bg-fuchsia-100/30 rounded-full blur-3xl -z-10" />

      {/* Subtle decorative dots */}
      <div className="absolute top-40 right-[12%] w-1.5 h-1.5 bg-purple-300 rounded-full hidden lg:block" />
      <div className="absolute top-52 right-[14%] w-1 h-1 bg-fuchsia-300 rounded-full hidden lg:block" />
      <div className="absolute bottom-48 left-[8%] w-1 h-1 bg-purple-400 rounded-full hidden lg:block" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0, 1] }}
          className="max-w-xl space-y-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 bg-purple-950 text-white rounded-full text-xs tracking-widest uppercase"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}
          >
            <Award size={13} strokeWidth={1.5} />
            New Collection 2026
          </motion.div>

          <h1 style={{ fontFamily: 'Playfair Display, serif' }} className="text-5xl md:text-7xl text-purple-950 leading-[1.05] tracking-tight">
            <span style={{ fontWeight: 400 }}>Furniture for</span>
            <br />
            <span style={{ fontWeight: 400 }}>your </span>
            <span className="bg-gradient-to-r from-purple-700 via-fuchsia-600 to-purple-700 bg-clip-text text-transparent" style={{ fontWeight: 700, fontStyle: 'italic' }}>
              feline
            </span>
            <br />
            <span style={{ fontWeight: 700 }}>royalty.</span>
          </h1>

          <p className="text-lg text-purple-800/50 leading-relaxed max-w-md" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>
            Elevate your home with our designer cat furniture — crafted for cats who know they&apos;re the real boss of the house.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <MagnetButton
              className="bg-purple-950 hover:bg-purple-900 text-white px-8 py-4 text-base shadow-xl shadow-purple-950/10 border-0 transition-all duration-300"
              onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="flex items-center gap-3" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>
                Explore Collection
                <ArrowRight size={16} strokeWidth={2} />
              </span>
            </MagnetButton>
            <MagnetButton
              className="border border-purple-200 hover:border-purple-300 hover:bg-purple-50/50 text-purple-900 px-8 py-4 text-base bg-white/60 backdrop-blur-sm transition-all duration-300"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="flex items-center gap-2" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>
                Our Story
              </span>
            </MagnetButton>
          </div>

          <div className="flex items-center gap-5 pt-8 border-t border-purple-100">
            <div className="flex -space-x-2.5">
              {[
                'https://images.unsplash.com/photo-1654648342143-4dab6c62bb4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdCUyMHdhcm18ZW58MXx8fHwxNzcxNTYwMzYyfDA&ixlib=rb-4.1.0&q=80&w=1080',
                'https://images.unsplash.com/photo-1672685667592-0392f458f46f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYW4lMjBwb3J0cmFpdCUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90fGVufDF8fHx8MTc3MTUwMTE5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
                'https://images.unsplash.com/photo-1765307639918-c4f2b3e57c52?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHdvbWFuJTIwbGlmZXN0eWxlJTIwcG9ydHJhaXQlMjBuYXR1cmFsfGVufDF8fHx8MTc3MTU4NDU2Mnww&ixlib=rb-4.1.0&q=80&w=1080',
              ].map((src, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.1, type: 'spring', stiffness: 300 }}
                  className="w-9 h-9 rounded-full border-2 border-white shadow-sm overflow-hidden"
                >
                  <img src={src} alt="" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-purple-500 text-purple-500" />
                ))}
                <span className="text-sm text-purple-950 ml-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 700 }}>4.9</span>
              </div>
              <span className="text-xs text-purple-400" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 400 }}>
                2,847 happy cat parents
              </span>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.25, 0.1, 0, 1] }}
          className="relative"
        >
          <div className="relative">
            {/* Main image */}
            <div className="relative aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl shadow-purple-900/10 border border-white/60">
              <img
                src="https://images.unsplash.com/photo-1719219915458-ebd880d73413?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzaWFuJTIwY2F0JTIwbHV4dXJpb3VzJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzE1ODM2NDF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Elegant cat in luxurious setting"
                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-700"
              />
              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 via-transparent to-transparent" />

              {/* Floating product card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.7, ease: [0.25, 0.1, 0, 1] }}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-lg border border-purple-50"
              >
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-purple-400 text-xs uppercase tracking-widest mb-1" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>Featured</p>
                    <h3 className="text-purple-950" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '18px' }}>The Royal Throne</h3>
                    <p className="text-purple-400 text-sm mt-0.5" style={{ fontFamily: 'DM Sans, sans-serif' }}>Velvet Cushion &bull; Solid Oak</p>
                  </div>
                  <span className="text-purple-950" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '22px' }}>$249</span>
                </div>
              </motion.div>
            </div>

            {/* Small floating cat image */}
            <motion.div
              className="absolute -top-5 -right-5 w-24 h-24 rounded-2xl overflow-hidden shadow-xl border-2 border-white rotate-3 hidden lg:block"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src="https://images.unsplash.com/photo-1761598128866-0d1f5ac1a5d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwZnVubnklMjBjYXQlMjBmYWNlJTIwY2xvc2UlMjB1cHxlbnwxfHx8fDE3NzE1ODM2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cute cat"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Refined best seller badge */}
            <motion.div
              className="absolute -bottom-3 -left-3 bg-purple-950 text-white px-4 py-2 rounded-full shadow-lg hidden lg:flex items-center gap-2"
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '12px', letterSpacing: '0.05em', textTransform: 'uppercase' }}
            >
              <TrendingUp size={13} strokeWidth={2} />
              Best Seller
            </motion.div>
          </div>

          {/* Glow effects */}
          <div className="absolute -top-16 -right-16 w-72 h-72 bg-purple-200/15 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-fuchsia-200/15 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}