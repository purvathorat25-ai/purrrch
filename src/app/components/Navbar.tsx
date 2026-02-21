import React from 'react';
import { ShoppingBag, Menu, Cat, ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/app/components/ui/sheet';
import { motion } from 'motion/react';

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'Cat Houses', id: 'shop' },
    { label: 'Cat Trees', id: 'shop' },
    { label: 'Gallery', id: 'memes' },
    { label: 'About', id: 'about' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_1px_0_0_rgba(139,92,246,0.08)] py-3'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.div
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="bg-purple-950 text-white p-2 rounded-lg">
            <Cat size={20} strokeWidth={1.5} />
          </div>
          <span style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '24px', letterSpacing: '-0.02em' }} className="text-purple-950">
            Purrch
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.id)}
              className="text-purple-900/60 hover:text-purple-950 transition-all duration-300 px-4 py-2 rounded-full hover:bg-purple-50/80 relative"
              style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: '14px', letterSpacing: '0.01em' }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative text-purple-900/70 hover:text-purple-950 hover:bg-purple-50 rounded-full">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-purple-600 rounded-full" />
          </Button>
          <Button
            className="bg-purple-950 hover:bg-purple-900 text-white rounded-full px-6 border-0 transition-all duration-300 gap-2"
            style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500, fontSize: '14px', letterSpacing: '0.01em' }}
          >
            Shop Now
            <ArrowRight size={14} strokeWidth={2} />
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-purple-900/70 hover:bg-purple-50 rounded-full">
            <ShoppingBag size={20} strokeWidth={1.5} />
          </Button>
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-purple-900/70 hover:bg-purple-50 rounded-full">
                <Menu size={20} strokeWidth={1.5} />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-white border-l border-purple-100/50">
              <div className="flex flex-col gap-2 mt-10">
                {navLinks.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-purple-900 py-3 px-4 rounded-xl hover:bg-purple-50 transition-colors"
                    style={{ fontFamily: 'Playfair Display, serif', fontWeight: 500, fontSize: '20px' }}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="h-px bg-purple-100 my-4" />
                <Button className="w-full bg-purple-950 hover:bg-purple-900 text-white rounded-full gap-2" style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 500 }}>
                  Shop Now
                  <ArrowRight size={14} strokeWidth={2} />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}