import React from 'react';
import { Instagram, Twitter, Facebook, Cat } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { motion } from 'motion/react';

export function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-purple-50/50 to-white border-t border-purple-100/50 pt-20 pb-10 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-fuchsia-100/30 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="bg-gradient-to-br from-purple-600 to-fuchsia-500 text-white p-2 rounded-xl shadow-md shadow-purple-300/20">
                <Cat size={20} />
              </div>
              <span className="bg-gradient-to-r from-purple-700 to-fuchsia-600 bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '24px' }}>
                Purrch
              </span>
              <span className="text-sm ml-0.5 -mt-3">😺</span>
            </div>
            <p className="text-purple-500/70 leading-relaxed max-w-xs" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Designing the future of feline furniture. Elegant, durable, and paw-sitively cat-approved. 🐾
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, label: 'Instagram' },
                { icon: Twitter, label: 'Twitter' },
                { icon: Facebook, label: 'Facebook' },
              ].map(({ icon: Icon, label }) => (
                <motion.div key={label} whileHover={{ scale: 1.1, y: -2 }}>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="hover:bg-purple-100 hover:text-purple-700 transition-colors rounded-xl"
                  >
                    <Icon size={20} />
                  </Button>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-purple-900 mb-6" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '16px' }}>Shop 🛍️</h4>
            <ul className="space-y-4 text-purple-600/70" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">Cat Houses</a></li>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">Cat Trees</a></li>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">Accessories</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-purple-900 mb-6" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '16px' }}>Support 💜</h4>
            <ul className="space-y-4 text-purple-600/70" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">Care Guide</a></li>
              <li><a href="#" className="hover:text-fuchsia-600 transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-purple-900 mb-6" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '16px' }}>Join the Clowder 📬</h4>
            <p className="text-purple-500/70 mb-4 text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Subscribe for exclusive offers, cat care tips, and daily dose of cat memes.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="your@email.com"
                className="bg-white/80 border-purple-200 focus:border-fuchsia-400 rounded-xl"
              />
              <Button className="bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white px-5 rounded-xl shadow-md shadow-purple-200/30">
                Join 🐾
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-purple-100/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-purple-400/70" style={{ fontFamily: 'DM Sans, sans-serif' }}>
          <p>© 2026 Purrch Inc. All rights reserved. Made with 💜 and 🐾</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-purple-700 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-purple-700 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
