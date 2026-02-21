import { motion } from "motion/react";
import { Button } from "@/app/components/ui/button";
import { FloatingCard } from "@/app/components/ui/FloatingCard";

export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
}

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className="group"
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-100 mb-4">
         <div className="absolute inset-0 bg-stone-200 animate-pulse" /> {/* Placeholder */}
         <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 relative z-10"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-20" />
          
          <div className="absolute bottom-4 left-4 right-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-30">
            <Button className="w-full bg-white text-stone-900 hover:bg-stone-100 shadow-lg rounded-full backdrop-blur-md bg-opacity-90">
              Add to Cart
            </Button>
          </div>
      </div>
      
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-medium text-stone-900">{product.name}</h3>
          <p className="text-sm text-stone-500">{product.category}</p>
        </div>
        <p className="text-lg font-serif font-bold text-amber-900">{product.price}</p>
      </div>
    </motion.div>
  );
}
