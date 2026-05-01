import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, Cpu, History, Zap, Lock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Armor', icon: Shield },
    { name: 'Technology', icon: Cpu },
    { name: 'Legacy', icon: History },
    { name: 'Systems', icon: Zap },
    { name: 'Access', icon: Lock },
  ];

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-iron-black/80 py-4 backdrop-blur-lg' : 'bg-transparent py-6'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-iron-blue shadow-[0_0_15px_rgba(79,195,247,0.8)] flex items-center justify-center">
             <Shield className="h-5 w-5 text-iron-black" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">STARK <span className="text-iron-blue">INDUSTRIES</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={`#${link.name.toLowerCase()}`} className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-iron-text/70 hover:text-white transition-colors">
              <link.icon className="h-4 w-4" />
              {link.name}
            </a>
          ))}
        </div>
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X size={28} /> : <Menu size={28} />}</button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden bg-iron-black/95 backdrop-blur-xl">
            <div className="flex flex-col gap-4 p-8">
              {navLinks.map((link) => (
                <a key={link.name} href={`#${link.name.toLowerCase()}`} onClick={() => setIsOpen(false)} className="flex items-center gap-4 text-lg font-bold uppercase tracking-widest text-iron-text">
                  <link.icon className="h-5 w-5 text-iron-blue" />
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
