import React from 'react';
import { Navbar } from '@/app/components/Navbar';
import { Hero } from '@/app/components/Hero';
import { CatMarquee } from '@/app/components/CatMarquee';
import { Benefits } from '@/app/components/Benefits';
import { ProductShowcase } from '@/app/components/ProductShowcase';
import { CatMemes } from '@/app/components/CatMemes';
import { About } from '@/app/components/About';
import { Footer } from '@/app/components/Footer';
import { FloatingPaws } from '@/app/components/FloatingPaws';
import { CatCursor } from '@/app/components/CatCursor';
import { GradientBackground } from '@/app/components/GradientBackground';

export function LandingPage() {
  return (
    <div className="min-h-screen font-sans text-purple-950 selection:bg-fuchsia-100 selection:text-fuchsia-900 paw-cursor" style={{ fontFamily: 'DM Sans, sans-serif' }}>
      <GradientBackground />
      <FloatingPaws />
      <CatCursor />
      <Navbar />
      <main>
        <Hero />
        <CatMarquee />
        <Benefits />
        <ProductShowcase />
        <section id="memes">
          <CatMemes />
        </section>
        <About />
      </main>
      <Footer />
    </div>
  );
}
