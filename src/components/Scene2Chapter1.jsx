import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tv, Shield, Utensils, Zap, Heart, X, Sparkles } from 'lucide-react';
import { CONFIG } from '../data/config';

const ICON_MAP = {
  Tv,
  Shield,
  Utensils,
  Zap,
  Heart
};

export default function Scene2Chapter1() {
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <section
      id="chapter-1"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 bg-gradient-to-b from-plum-950 via-burgundy-900 to-plum-950 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="text-xs uppercase tracking-[0.3em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter1.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold gold-gradient-text mb-4">
          {CONFIG.chapter1.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-lg italic">
          "{CONFIG.chapter1.subtitle}"
        </p>
        <div className="w-20 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      <div className="relative w-full max-w-5xl">
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
          <svg viewBox="0 0 800 400" className="w-full h-full text-gold">
            <path d="M 100 350 L 100 200 L 250 100 L 400 200 L 400 350 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M 400 350 L 400 200 L 550 100 L 700 200 L 700 350 Z" fill="none" stroke="currentColor" strokeWidth="2" />
            <rect x="220" y="250" width="60" height="100" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="250" cy="160" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          {CONFIG.chapter1.memories.map((mem, index) => {
            const IconComponent = ICON_MAP[mem.icon] || Sparkles;
            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8, scale: 1.02 }}
                onClick={() => setSelectedMemory(mem)}
                className="glass-card p-6 rounded-2xl cursor-pointer border-gold/30 hover:border-gold/80 transition-all shadow-xl group relative overflow-hidden min-h-[140px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold bg-gold/10 px-2.5 py-1 rounded-full border border-gold/20">
                    {mem.tag}
                  </span>
                  <div className="p-2 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-plum-950 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-xl font-serif font-semibold text-ivory mb-2 group-hover:text-gold-light transition-colors">
                  {mem.title}
                </h3>
                <p className="text-xs sm:text-sm text-ivory-warm/70 line-clamp-2">
                  {mem.summary}
                </p>

                <div className="mt-4 flex items-center text-xs font-serif text-gold/80 group-hover:text-gold">
                  <span>Read Memory</span>
                  <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 bg-plum-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-gold max-w-lg w-full p-8 rounded-3xl relative border-gold shadow-2xl"
            >
              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 p-2 text-gold/80 hover:text-gold hover:bg-gold/10 rounded-full transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase tracking-widest text-gold block mb-2">
                {selectedMemory.tag}
              </span>

              <h3 className="text-2xl font-serif font-bold gold-gradient-text mb-4">
                {selectedMemory.title}
              </h3>

              <p className="text-ivory/90 leading-relaxed text-sm sm:text-base font-sans mb-6">
                {selectedMemory.fullStory}
              </p>

              <div className="p-3 rounded-xl bg-plum-950/60 border border-gold/20 text-xs text-gold/70 font-mono">
                💡 Developer Note: Jash can edit this text in <code className="text-gold">src/data/config.js</code> under <code className="text-gold">CONFIG.chapter1.memories</code>.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
