import React from 'react';
import { motion } from 'motion/react';

const memories = [
  {
    id: 1,
    title: "The Guiding Light",
    description: "Always showing the way, even when the path seemed dark. Your wisdom is my compass.",
    image: "https://picsum.photos/seed/father1/800/600",
    date: "A Lifetime of Wisdom"
  },
  {
    id: 2,
    title: "Unwavering Strength",
    description: "The pillar of our family. Your resilience taught me that nothing is impossible with heart.",
    image: "https://picsum.photos/seed/strength/800/600",
    date: "The Foundation"
  },
  {
    id: 3,
    title: "Moments of Joy",
    description: "The laughter that fills our home. Your smile is the greatest gift we've ever known.",
    image: "https://picsum.photos/seed/joy/800/600",
    date: "Pure Happiness"
  }
];

export const Memories: React.FC = () => {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >
        <h2 className="font-display text-4xl md:text-6xl mb-4">Cherished Memories</h2>
        <div className="w-24 h-1 bg-gold mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2, duration: 0.8 }}
            className="group"
          >
            <div className="relative overflow-hidden rounded-2xl aspect-[3/4] mb-6 glass p-2">
              <img
                src={memory.image}
                alt={memory.title}
                className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-gold text-sm font-medium mb-2">{memory.date}</span>
                <h3 className="text-2xl font-display mb-2">{memory.title}</h3>
              </div>
            </div>
            <div className="text-center md:text-left px-2">
              <h3 className="text-2xl font-display mb-3 text-gold">{memory.title}</h3>
              <p className="text-white/60 font-serif italic leading-relaxed">
                {memory.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
