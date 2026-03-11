import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

export const Celebration: React.FC = () => {
  const [candlesLit, setCandlesLit] = useState(false);
  const [celebrated, setCelebrated] = useState(false);

  const handleCelebrate = () => {
    setCelebrated(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <section className="py-24 px-4 flex flex-col items-center justify-center min-h-screen text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-16"
      >
        <h2 className="font-display text-5xl md:text-7xl mb-4 text-glow">The Grand Finale</h2>
        <p className="font-serif italic text-white/60 text-xl">Make a wish, Dad!</p>
      </motion.div>

      <div className="relative mb-20">
        {/* Birthday Cake Illustration */}
        <div className="relative w-64 h-64 mx-auto">
          {/* Cake Base */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-32 bg-gold/20 rounded-t-3xl border-2 border-gold/40 glass" />
          <div className="absolute bottom-32 left-1/2 -translate-x-1/2 w-40 h-24 bg-gold/30 rounded-t-2xl border-2 border-gold/40 glass" />
          
          {/* Candles */}
          <div className="absolute bottom-56 left-1/2 -translate-x-1/2 flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative w-2 h-12 bg-white/80 rounded-full">
                <AnimatePresence>
                  {candlesLit && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      className="absolute -top-4 left-1/2 -translate-x-1/2 w-4 h-6 bg-orange-500 rounded-full blur-[2px]"
                      style={{
                        boxShadow: '0 0 10px #f97316, 0 0 20px #f97316'
                      }}
                    >
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 0.5 }}
                        className="w-full h-full bg-yellow-300 rounded-full"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {!candlesLit ? (
          <button
            onClick={() => setCandlesLit(true)}
            className="mt-8 px-8 py-3 glass rounded-full text-gold hover:bg-white/10 transition-all"
          >
            Light the Candles
          </button>
        ) : !celebrated ? (
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={handleCelebrate}
            className="mt-8 px-8 py-3 bg-gold text-deep-blue font-bold rounded-full hover:bg-gold-light transition-all shadow-[0_0_30px_rgba(212,175,55,0.5)]"
          >
            Blow & Celebrate!
          </motion.button>
        ) : null}
      </div>

      <AnimatePresence>
        {celebrated && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-12"
          >
            <h3 className="font-display text-4xl md:text-6xl text-gold mb-4 tracking-widest">CHEERS TO YOU!</h3>
            <p className="font-serif text-2xl italic text-white/80">“Thanks for always being my hero, Dad ❤️”</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
