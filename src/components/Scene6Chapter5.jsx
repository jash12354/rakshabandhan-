import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CONFIG } from '../data/config';
import Mandala from './Mandala';
import Diya from './Diya';
import Rakhi3DSVG from './Rakhi3DSVG';
import MarigoldPetals from './MarigoldPetals';

export default function Scene6Chapter5() {
  const [isConnected, setIsConnected] = useState(false);

  const handleConnect = () => {
    setIsConnected(true);

    confetti({
      particleCount: 160,
      spread: 110,
      origin: { y: 0.5 },
      colors: ['#ffe599', '#d4af37', '#f59e0b', '#a4133c', '#ffffff']
    });
  };

  return (
    <section
      id="chapter-5"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000"
      style={{
        backgroundColor: isConnected ? '#1c0626' : '#0d0312'
      }}
    >
      <MarigoldPetals active={isConnected} count={35} />

      {/* Chapter Title */}
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter5.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text mb-4">
          {CONFIG.chapter5.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter5.subtitle}"
        </p>
        <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      {/* Main Interactive Ritual Stage */}
      <div className="relative max-w-4xl w-full min-h-[420px] flex flex-col items-center justify-between z-10 my-auto">

        {/* Background Mandala Reveal */}
        {isConnected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.3 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <Mandala className="w-[480px] h-[480px] sm:w-[650px] sm:h-[650px] text-gold" />
          </motion.div>
        )}

        {/* Diyas Illumination */}
        <div className="w-full flex justify-between px-6 sm:px-12 mb-8">
          <Diya className={isConnected ? "opacity-100 scale-125 transition-all duration-700" : "opacity-40"} />
          <Diya className={isConnected ? "opacity-100 scale-125 transition-all duration-700" : "opacity-40"} />
        </div>

        {/* Brother & Sister Nodes with Golden Connecting Thread */}
        <div className="w-full flex items-center justify-between px-4 sm:px-12 relative">

          {/* BROTHER NODE - JASH */}
          <div className="flex flex-col items-center z-20">
            <motion.div
              animate={{ scale: isConnected ? [1, 1.12, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2.2 }}
              className="w-16 h-16 sm:w-22 sm:h-22 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark flex items-center justify-center text-plum-950 font-serif font-extrabold text-lg sm:text-2xl shadow-[0_0_25px_#ffe599] border-2 border-gold-light"
            >
              {CONFIG.chapter5.brotherNode}
            </motion.div>
            <span className="text-xs font-mono text-gold mt-2 uppercase tracking-widest font-bold">BROTHER</span>
          </div>

          {/* Golden Connecting Thread */}
          <div className="flex-1 relative h-1.5 mx-4 sm:mx-8">
            <div className="absolute inset-0 bg-gold/20 rounded-full" />

            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: isConnected ? '100%' : '0%' }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-light via-gold to-gold-amber shadow-[0_0_25px_#ffe599] rounded-full"
            />

            {/* Center 3D Rakhi Knot Formation */}
            <AnimatePresence>
              {isConnected && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.6, duration: 0.9, type: 'spring' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                >
                  <Rakhi3DSVG className="w-28 h-28 sm:w-36 sm:h-36" glow={true} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* SISTER NODE - TANVI */}
          <div className="flex flex-col items-center z-20">
            <motion.div
              animate={{ scale: isConnected ? [1, 1.12, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2.2, delay: 0.5 }}
              className="w-16 h-16 sm:w-22 sm:h-22 rounded-full bg-gradient-to-br from-burgundy-700 via-plum-700 to-gold flex items-center justify-center text-ivory font-serif font-extrabold text-lg sm:text-2xl shadow-[0_0_25px_#ffe599] border-2 border-gold-light"
            >
              {CONFIG.chapter5.sisterNode}
            </motion.div>
            <span className="text-xs font-mono text-gold mt-2 uppercase tracking-widest font-bold">SISTER</span>
          </div>
        </div>

        {/* CTA & Sequential Climax Phrases */}
        <div className="mt-14 text-center z-20">
          {!isConnected ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleConnect}
              className="gold-button-3d px-10 py-4 rounded-full text-plum-950 font-serif font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase cursor-pointer transition-all border border-gold-light min-h-[52px]"
            >
              {CONFIG.chapter5.cta} ✨
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2 }}
              className="space-y-3"
            >
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4 }}
                className="text-xl sm:text-2xl font-serif text-ivory-warm"
              >
                ONE THREAD.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3.2 }}
                className="text-2xl sm:text-3xl font-serif text-gold-light font-bold"
              >
                ONE BOND.
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4.0 }}
                className="text-2xl sm:text-3xl font-serif text-gold-light font-extrabold uppercase tracking-widest"
              >
                FOREVER.
              </motion.p>
              <div className="w-20 h-[1px] bg-gold mx-auto my-4" />
              <h3 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text tracking-wider">
                {CONFIG.chapter5.finalTitle}
              </h3>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
