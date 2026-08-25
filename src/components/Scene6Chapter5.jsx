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
      particleCount: 150,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#ffe599', '#d4af37', '#f59e0b', '#a4133c', '#ffffff']
    });
  };

  return (
    <section
      id="chapter-5"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 bg-plum-950 flex flex-col items-center justify-center overflow-hidden transition-colors duration-1000"
      style={{
        backgroundColor: isConnected ? '#1f0827' : '#0f0514'
      }}
    >
      <MarigoldPetals active={isConnected} count={30} />

      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <span className="text-xs uppercase tracking-[0.3em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter5.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold gold-gradient-text mb-4">
          {CONFIG.chapter5.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter5.subtitle}"
        </p>
        <div className="w-20 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      <div className="relative max-w-4xl w-full min-h-[400px] flex flex-col items-center justify-between z-10 my-auto">
        {isConnected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.25 }}
            transition={{ duration: 1.5 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            <Mandala className="w-[450px] h-[450px] sm:w-[600px] sm:h-[600px] text-gold" />
          </motion.div>
        )}

        <div className="w-full flex justify-between px-8 mb-8">
          <Diya className={isConnected ? "opacity-100 scale-110 transition-all duration-700" : "opacity-40"} />
          <Diya className={isConnected ? "opacity-100 scale-110 transition-all duration-700" : "opacity-40"} />
        </div>

        <div className="w-full flex items-center justify-between px-4 sm:px-12 relative">
          <div className="flex flex-col items-center z-20">
            <motion.div
              animate={{ scale: isConnected ? [1, 1.1, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-plum-950 font-serif font-extrabold text-lg sm:text-xl shadow-gold-glow border-2 border-gold-light"
            >
              {CONFIG.chapter5.brotherNode}
            </motion.div>
            <span className="text-xs font-mono text-gold mt-2 uppercase tracking-widest">BROTHER</span>
          </div>

          <div className="flex-1 relative h-1 mx-4 sm:mx-8">
            <div className="absolute inset-0 bg-gold/20 rounded-full" />

            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: isConnected ? '100%' : '0%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold-light via-gold to-gold-amber shadow-[0_0_20px_#ffe599] rounded-full"
            />

            <AnimatePresence>
              {isConnected && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 1.5, duration: 0.8, type: 'spring' }}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                >
                  <Rakhi3DSVG className="w-24 h-24 sm:w-32 sm:h-32" glow={true} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col items-center z-20">
            <motion.div
              animate={{ scale: isConnected ? [1, 1.1, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-burgundy-700 via-plum-700 to-gold flex items-center justify-center text-ivory font-serif font-extrabold text-lg sm:text-xl shadow-gold-glow border-2 border-gold-light"
            >
              {CONFIG.chapter5.sisterNode}
            </motion.div>
            <span className="text-xs font-mono text-gold mt-2 uppercase tracking-widest">SISTER</span>
          </div>
        </div>

        <div className="mt-12 text-center z-20">
          {!isConnected ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleConnect}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-gold-dark via-gold to-gold-amber text-plum-950 font-serif font-bold text-sm sm:text-base tracking-widest uppercase shadow-gold-glow cursor-pointer transition-all border border-gold-light min-h-[48px]"
            >
              {CONFIG.chapter5.cta} ✨
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
              className="space-y-2"
            >
              <p className="text-xl sm:text-2xl font-serif text-ivory-warm">
                {CONFIG.chapter5.line1}
              </p>
              <p className="text-2xl sm:text-3xl font-serif text-gold-light font-bold">
                {CONFIG.chapter5.line2}
              </p>
              <div className="w-16 h-[1px] bg-gold mx-auto my-4" />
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
