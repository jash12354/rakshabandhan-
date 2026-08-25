import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CONFIG } from '../data/config';
import Mandala from './Mandala';
import Rakhi3DSVG from './Rakhi3DSVG';

export default function Scene1Intro({ onBegin }) {
  const [isBegun, setIsBegun] = useState(false);

  const handleBegin = () => {
    setIsBegun(true);

    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.7 },
      colors: ['#ffe599', '#d4af37', '#f59e0b', '#5c0f2b', '#ffffff']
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
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#0d0312] px-6 py-12 perspective-2000"
    >
      {/* Fog & Atmospheric Lighting Layer */}
      <div className="absolute inset-0 fog-layer pointer-events-none z-0" />

      {/* Rotating Background Watermark Mandala */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 z-0">
        <Mandala className="w-[380px] h-[350px] sm:w-[680px] sm:h-[680px] text-gold" />
      </div>

      {/* Travelling Thin Glowing Golden Thread */}
      <motion.div
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '100%', opacity: [0, 1, 1, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        className="absolute top-1/2 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-light to-transparent shadow-[0_0_20px_#ffe599] pointer-events-none z-10"
      />

      {/* Main 3D Container Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, rotateX: 10 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="relative z-20 max-w-2xl w-full glass-card-gold p-8 sm:p-14 rounded-[2.5rem] text-center border-gold/40 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col items-center my-auto transform-style-3d"
      >
        {/* Traditional Ornamental Frame Corner Accents */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/70 rounded-tl-md" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/70 rounded-tr-md" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/70 rounded-bl-md" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/70 rounded-br-md" />

        {/* Center Floating 3D Rakhi Ornament */}
        <motion.div
          animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="mb-6 pointer-events-none"
        >
          <Rakhi3DSVG className="w-28 h-28 sm:w-36 sm:h-36" glow={true} />
        </motion.div>

        {/* Timed Sequential Text Reveals */}
        <motion.p
          initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="text-ivory-warm/90 italic font-serif text-base sm:text-lg mb-2 tracking-wide"
        >
          "{CONFIG.intro.line1}"
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 2.0 }}
          className="text-gold-light italic font-serif text-base sm:text-lg mb-8 tracking-wide"
        >
          "{CONFIG.intro.line2}"
        </motion.p>

        {/* Main Header */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 3.2 }}
          className="mb-8"
        >
          <span className="text-[11px] uppercase tracking-[0.35em] text-gold/80 block mb-2 font-mono">
            RAKSHA BANDHAN SPECIAL
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-extrabold gold-gradient-text tracking-wide leading-tight">
            {CONFIG.intro.title}
          </h1>
          <div className="w-28 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto my-4" />
          <p className="text-lg sm:text-2xl font-serif text-ivory tracking-[0.25em] uppercase font-semibold">
            {CONFIG.intro.subtitle}
          </p>
        </motion.div>

        {/* Physical 3D CTA Button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 4.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleBegin}
          className="gold-button-3d relative px-10 py-4 rounded-full text-plum-950 font-serif font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase cursor-pointer min-h-[52px] flex items-center space-x-2 border border-gold-light"
        >
          <span>{CONFIG.intro.cta}</span>
          <span className="text-lg">✨</span>
        </motion.button>
      </motion.div>
    </section>
  );
}
