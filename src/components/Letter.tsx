import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export const Letter: React.FC = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-16 rounded-[2rem] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Heart className="w-32 h-32 text-gold fill-gold" />
          </div>

          <div className="relative z-10">
            <span className="font-serif italic text-gold text-xl mb-8 block">Dearest Dad,</span>
            
            <div className="space-y-6 font-serif text-lg md:text-xl text-white/90 leading-relaxed italic">
              <p>
                As I sit down to write this, I find myself overwhelmed with gratitude for everything you've done for us. You've always been more than just a father; you've been our rock, our mentor, and our greatest cheerleader.
              </p>
              <p>
                Your strength isn't just in the big decisions you make, but in the quiet moments—the way you listen, the way you encourage us to be our best selves, and the way you lead by example with integrity and kindness.
              </p>
              <p>
                You taught me that success isn't measured by what we have, but by who we are and how we treat others. Your legacy is written in the love you've poured into our lives.
              </p>
              <p>
                Thank you for being the hero I never had to look for in books or movies, because you were right here in front of me.
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10">
              <p className="font-serif italic text-gold text-xl">With all my love and respect,</p>
              <p className="font-display text-2xl mt-2 tracking-widest uppercase">Your Loving Child</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
