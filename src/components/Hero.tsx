import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

interface HeroProps {
  onNext: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNext }) => {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="max-w-4xl"
      >
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-serif italic text-gold text-xl md:text-2xl mb-4 block tracking-widest uppercase"
        >
          Celebrating a Legend
        </motion.span>
        
        <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-bold mb-6 text-glow tracking-tighter leading-none">
          Happy Birthday, <br />
          <span className="text-white">Dad ❤️</span>
        </h1>
        
        <p className="font-serif text-lg md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed italic">
          “You are my guide, my hero, and my inspiration. Today, we celebrate the man who built our world with love and strength.”
        </p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-6"
        >
          <button
            onClick={onNext}
            className="px-8 py-4 glass rounded-full text-gold font-medium hover:bg-white/10 transition-all duration-300 group flex items-center gap-2"
          >
            Begin the Journey
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
        onClick={onNext}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-gold/50 w-8 h-8" />
        </motion.div>
      </motion.div>
    </section>
  );
};
