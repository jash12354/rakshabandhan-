import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tv, Shield, Utensils, Zap, Heart, X, Sparkles } from 'lucide-react';
import { CONFIG } from '../data/config';
import Diya from './Diya';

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
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 bg-gradient-to-b from-[#0d0312] via-[#21082c] to-[#0d0312] flex flex-col items-center justify-center overflow-hidden perspective-2000"
    >
      {/* Chapter Header */}
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter1.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text mb-4">
          {CONFIG.chapter1.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-lg italic">
          "{CONFIG.chapter1.subtitle}"
        </p>
        <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      {/* 3D Childhood Room Architecture Frame */}
      <div className="relative w-full max-w-5xl z-10">
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-30 pointer-events-none">
          <Diya className="w-16 h-16" />
        </div>

        {/* Floating Physical Memory Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {CONFIG.chapter1.memories.map((mem, index) => {
            const IconComponent = ICON_MAP[mem.icon] || Sparkles;
            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 40, rotateX: 15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                whileHover={{ y: -10, rotateY: 5, scale: 1.03 }}
                onClick={() => setSelectedMemory(mem)}
                className="glass-card-3d p-7 rounded-3xl cursor-pointer border-gold/30 hover:border-gold/80 transition-all shadow-[0_15px_30px_rgba(0,0,0,0.6)] group relative overflow-hidden transform-style-3d min-h-[160px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                    {mem.tag}
                  </span>
                  <div className="p-2.5 rounded-full bg-gold/10 text-gold group-hover:bg-gold group-hover:text-plum-950 transition-colors">
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-xl font-serif font-bold text-ivory mb-2 group-hover:text-gold-light transition-colors">
                  {mem.title}
                </h3>
                <p className="text-xs sm:text-sm text-ivory-warm/70 line-clamp-2">
                  {mem.summary}
                </p>

                <div className="mt-5 flex items-center text-xs font-serif text-gold/80 group-hover:text-gold font-semibold">
                  <span>Explore Memory</span>
                  <span className="ml-1.5 transition-transform group-hover:translate-x-1.5">→</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Camera Zoom Memory Modal */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 bg-[#0d0312]/85 backdrop-blur-lg flex items-center justify-center p-4 perspective-1000"
          >
            <motion.div
              initial={{ scale: 0.85, rotateX: -15, y: 30 }}
              animate={{ scale: 1, rotateX: 0, y: 0 }}
              exit={{ scale: 0.85, rotateX: 15, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-gold max-w-lg w-full p-8 sm:p-10 rounded-3xl relative border-gold shadow-[0_25px_60px_rgba(0,0,0,0.9)]"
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

              <h3 className="text-2xl sm:text-3xl font-serif font-extrabold gold-gradient-text mb-4">
                {selectedMemory.title}
              </h3>

              <p className="text-ivory/90 leading-relaxed text-sm sm:text-base font-sans mb-6">
                {selectedMemory.fullStory}
              </p>

              <div className="p-3.5 rounded-xl bg-plum-950/70 border border-gold/20 text-xs text-gold/80 font-mono">
                💡 Developer Note: Jash can edit this memory in <code className="text-gold font-bold">src/data/config.js</code> under <code className="text-gold font-bold">CONFIG.chapter1.memories</code>.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
