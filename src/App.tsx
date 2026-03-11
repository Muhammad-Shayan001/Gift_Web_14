import React, { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Background } from './components/Background';
import { Hero } from './components/Hero';
import { Memories } from './components/Memories';
import { Letter } from './components/Letter';
import { Celebration } from './components/Celebration';

export default function App() {
  const celebrationRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const scrollToCelebration = () => {
    celebrationRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-screen selection:bg-gold selection:text-deep-blue">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Background Elements */}
      <Background />

      {/* Content Sections */}
      <div className="relative z-10">
        <Hero onNext={() => document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth' })} />
        
        <div id="memories">
          <Memories />
        </div>

        <Letter />

        <div ref={celebrationRef}>
          <Celebration />
        </div>

        {/* Footer */}
        <footer className="py-12 text-center border-t border-white/5 glass mt-24">
          <p className="font-serif italic text-white/40 text-sm tracking-widest uppercase">
            Designed with Love & Respect • 2026
          </p>
        </footer>
      </div>

      {/* Floating Action Button for quick celebration */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={scrollToCelebration}
        className="fixed bottom-8 right-8 w-14 h-14 glass rounded-full flex items-center justify-center text-gold z-40 hover:bg-white/10 transition-all shadow-2xl"
        title="Go to Celebration"
      >
        🎂
      </motion.button>
    </main>
  );
}
