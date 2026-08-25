import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { CONFIG } from '../data/config';
import Mandala from './Mandala';
import Diya from './Diya';
import GoldParticlesCanvas from './GoldParticlesCanvas';
import MarigoldPetals from './MarigoldPetals';

export default function Scene8FinalCelebration({ onRestart }) {
  const handleRestart = () => {
    if (onRestart) onRestart();
    const introEl = document.getElementById('intro');
    if (introEl) {
      introEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="chapter-7"
      className="relative min-h-screen w-full py-20 px-6 bg-gradient-to-b from-plum-950 via-burgundy-900 to-plum-950 flex flex-col items-center justify-center overflow-hidden text-center"
    >
      <GoldParticlesCanvas density={50} />
      <MarigoldPetals active={true} count={20} />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
        <Mandala className="w-[350px] h-[350px] sm:w-[650px] sm:h-[650px] text-gold" />
      </div>

      <div className="flex space-x-8 sm:space-x-16 mb-8 z-10">
        <Diya className="w-12 h-12 sm:w-16 sm:h-16" />
        <Diya className="w-16 h-16 sm:w-20 sm:h-20" />
        <Diya className="w-12 h-12 sm:w-16 sm:h-16" />
      </div>

      <div className="max-w-3xl w-full z-10 space-y-6">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold-light/90 font-serif italic text-base sm:text-xl"
        >
          "{CONFIG.chapter7.line1}"
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-ivory-warm font-serif italic text-base sm:text-xl"
        >
          "{CONFIG.chapter7.line2}"
        </motion.p>

        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-6" />

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-3xl sm:text-6xl md:text-7xl font-serif font-extrabold gold-gradient-text tracking-wider leading-tight drop-shadow-2xl"
        >
          {CONFIG.chapter7.mainHeader}
        </motion.h2>

        <motion.h3
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.9 }}
          className="text-2xl sm:text-4xl font-serif text-ivory tracking-widest uppercase font-semibold"
        >
          {CONFIG.chapter7.subHeader}
        </motion.h3>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
          className="text-xs sm:text-sm font-mono uppercase tracking-[0.3em] text-gold/80 pt-2"
        >
          {CONFIG.chapter7.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5 }}
          className="pt-8"
        >
          <button
            onClick={handleRestart}
            className="px-8 py-4 rounded-full bg-gold/10 hover:bg-gold text-gold hover:text-plum-950 border border-gold font-serif font-bold text-xs sm:text-sm tracking-widest uppercase transition-all shadow-gold-glow flex items-center space-x-2 mx-auto cursor-pointer min-h-[48px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{CONFIG.chapter7.restartCTA}</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
