import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
// Corrected: Go up from 'components' to 'app', then up to 'src', then into 'data'
import { products } from '../../data/products';
import { Button } from './ui/button';
import { ShoppingBag, Star, Heart } from 'lucide-react';
import { Badge } from './ui/badge';
import { FloatingCard } from './ui/FloatingCard';

export function ProductShowcase() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'house' | 'tree'>('all');
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());

  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  const toggleLike = (id: string) => {
    setLikedProducts(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section id="shop" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-50/50 via-fuchsia-50/30 to-white" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-14 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <span className="text-3xl mb-3 block">🛍️</span>
            <h2 className="text-4xl text-purple-950 mb-4" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
              Curated <span className="italic text-fuchsia-600">Collection</span>
            </h2>
            <p className="text-purple-600/70 text-lg" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Premium cat furniture for the modern home and the discerning cat. Each piece is paw-picked for excellence.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-lg shadow-purple-100/30 border border-purple-100/50"
          >
            {[
              { key: 'all' as const, label: 'All ✨' },
              { key: 'house' as const, label: 'Houses 🏠' },
              { key: 'tree' as const, label: 'Trees 🌲' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-6 py-2.5 rounded-full text-sm transition-all duration-300 ${
                  activeCategory === key
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-md'
                    : 'text-purple-600 hover:bg-purple-50'
                }`}
                style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}
              >
                {label}
              </button>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                key={product.id}
              >
                <FloatingCard depth={5}>
                  <div className="group relative bg-white/90 backdrop-blur-sm rounded-3xl overflow-hidden shadow-lg shadow-purple-100/20 hover:shadow-2xl hover:shadow-purple-200/40 transition-all duration-500 border border-purple-100/30">
                    <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-purple-100 to-fuchsia-50">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700"
                      />

                      <div className="absolute top-4 left-4">
                        <Badge className="bg-white/90 backdrop-blur-sm text-purple-700 px-3 py-1.5 shadow-md border border-purple-100/50 rounded-full" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '12px' }}>
                          {product.category === 'house' ? '🏠 House' : '🌲 Tree'}
                        </Badge>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleLike(product.id)}
                        className={`absolute top-4 right-4 p-2.5 rounded-full shadow-md backdrop-blur-sm transition-all duration-300 ${
                          likedProducts.has(product.id)
                            ? 'bg-fuchsia-500 text-white'
                            : 'bg-white/90 text-purple-400 hover:text-fuchsia-500 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0'
                        }`}
                      >
                        <Heart size={18} fill={likedProducts.has(product.id) ? 'currentColor' : 'none'} />
                      </motion.button>

                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-purple-900/60 to-transparent">
                        <Button className="w-full bg-white text-purple-900 hover:bg-purple-50 shadow-xl rounded-xl h-12 gap-2" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                          <ShoppingBag size={18} /> Add to Cart 🐾
                        </Button>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl text-purple-900 group-hover:text-fuchsia-600 transition-colors" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
                          {product.name}
                        </h3>
                        <div className="flex items-center gap-1 text-amber-500 text-sm" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                          <Star size={14} fill="currentColor" />
                          4.9
                        </div>
                      </div>

                      <p className="text-purple-500/70 text-sm mb-4 line-clamp-2 min-h-[2.5rem]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                        {product.description}
                      </p>

                      <div className="flex justify-between items-center pt-4 border-t border-purple-100/50">
                        <span className="text-2xl bg-gradient-to-r from-purple-700 to-fuchsia-600 bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700 }}>
                          ${product.price}
                        </span>
                        <div className="text-xs text-purple-400 tracking-wider uppercase" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600 }}>
                          Free Shipping 📦
                        </div>
                      </div>
                    </div>
                  </div>
                </FloatingCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}