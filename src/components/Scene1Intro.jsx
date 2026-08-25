import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CONFIG } from '../data/config';
import Mandala from './Mandala';

export default function Scene1Intro({ onBegin }) {
  const [isBegun, setIsBegun] = useState(false);

  const handleBegin = () => {
    setIsBegun(true);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#ffe599', '#d4af37', '#f59e0b', '#5c0f2b']
    });

    setTimeout(() => {
      onBegin();
      const nextEl = document.getElementById('chapter-1');
      if (nextEl) {
        nextEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1200);
  };

  return (
    <section
      id="intro"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-plum-950 px-6 py-12"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-15">
        <Mandala className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] text-gold" />
      </div>

      <motion.div
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: isBegun ? '100%' : '100%', opacity: [0, 1, 1, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent shadow-gold-glow pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="relative z-10 max-w-2xl w-full glass-card-gold p-8 sm:p-12 rounded-3xl text-center border-gold/40 shadow-2xl flex flex-col items-center my-auto"
      >
        <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-gold/60 rounded-tl-sm" />
        <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-gold/60 rounded-tr-sm" />
        <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-gold/60 rounded-bl-sm" />
        <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-gold/60 rounded-br-sm" />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="text-ivory-warm/80 italic font-serif text-base sm:text-lg mb-2"
        >
          "{CONFIG.intro.line1}"
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="text-gold-light/90 italic font-serif text-base sm:text-lg mb-8"
        >
          "{CONFIG.intro.line2}"
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 3.5 }}
          className="mb-6"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold/70 block mb-2 font-mono">
            RAKSHA BANDHAN SPECIAL
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold gold-gradient-text tracking-wide leading-tight">
            {CONFIG.intro.title}
          </h1>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-4" />
          <p className="text-lg sm:text-2xl font-serif text-ivory tracking-widest uppercase">
            {CONFIG.intro.subtitle}
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 4.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(212, 175, 55, 0.7)" }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBegin}
          className="relative group mt-4 px-8 py-4 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-amber text-plum-950 font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-gold-glow cursor-pointer transition-all border border-gold-light min-h-[48px]"
        >
          <span className="relative z-10 flex items-center space-x-2">
            <span>{CONFIG.intro.cta}</span>
            <span className="text-lg">✨</span>
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
