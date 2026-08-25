import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Lock, Unlock, Sparkles } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function Scene7Chapter6() {
  const [message, setMessage] = useState('');
  const [isSealed, setIsSealed] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const savedMsg = localStorage.getItem('rakhi_future_capsule_msg');
    if (savedMsg) {
      setMessage(savedMsg);
      setIsSealed(true);
    }
  }, []);

  const handleSeal = (e) => {
    e.preventDefault();
    if (!message.trim()) return;

    localStorage.setItem('rakhi_future_capsule_msg', message);
    setIsSealed(true);

    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#ffe599', '#d4af37', '#f59e0b']
    });
  };

  const handleUnseal = () => {
    setShowPreview(true);
  };

  return (
    <section
      id="chapter-6"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 bg-gradient-to-b from-[#0d0312] via-[#1a0624] to-[#0d0312] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter6.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text mb-4">
          {CONFIG.chapter6.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter6.subtitle}"
        </p>
        <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      {/* 3D Floating Time Capsule Box */}
      <div className="max-w-xl w-full z-10">
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="glass-card-gold p-8 sm:p-12 rounded-[2.5rem] border-gold shadow-[0_25px_60px_rgba(0,0,0,0.9)] text-center relative overflow-hidden"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-mono mb-6">
            <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
            <span>{CONFIG.chapter6.capsuleLabel}</span>
          </div>

          <p className="text-lg font-serif text-ivory mb-6 font-semibold">
            "{CONFIG.chapter6.capsuleTagline}"
          </p>

          <AnimatePresence mode="wait">
            {!isSealed ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSeal}
                className="space-y-4"
              >
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={CONFIG.chapter6.placeholder}
                  rows={5}
                  required
                  className="w-full p-4.5 rounded-2xl bg-[#0d0312]/90 border border-gold/40 text-ivory placeholder-gold/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm font-sans resize-none"
                />

                <button
                  type="submit"
                  className="gold-button-3d w-full py-4 rounded-2xl text-plum-950 font-serif font-extrabold text-sm tracking-[0.2em] uppercase shadow-gold-glow cursor-pointer transition-transform flex items-center justify-center space-x-2 border border-gold-light min-h-[50px]"
                >
                  <Lock className="w-4 h-4" />
                  <span>{CONFIG.chapter6.sealButton}</span>
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="sealed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="w-18 h-18 bg-gold/20 rounded-full flex items-center justify-center mx-auto border border-gold shadow-[0_0_20px_#ffe599]">
                  <Lock className="w-9 h-9 text-gold animate-bounce" />
                </div>

                <h3 className="text-2xl font-serif font-extrabold gold-gradient-text">
                  {CONFIG.chapter6.sealedText}
                </h3>

                {showPreview && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="p-4.5 rounded-2xl bg-[#0d0312]/95 border border-gold/40 text-left text-sm text-ivory-warm font-sans italic"
                  >
                    "{message}"
                  </motion.div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  {!showPreview && (
                    <button
                      onClick={handleUnseal}
                      className="px-6 py-3 rounded-full bg-gold/15 hover:bg-gold/30 text-gold border border-gold/50 text-xs font-serif font-bold tracking-wider uppercase transition-all flex items-center space-x-2 cursor-pointer min-h-[44px]"
                    >
                      <Unlock className="w-3.5 h-3.5" />
                      <span>{CONFIG.chapter6.reopenButton}</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      setIsSealed(false);
                      setShowPreview(false);
                    }}
                    className="px-6 py-3 rounded-full text-gold/70 hover:text-gold text-xs font-serif tracking-wider uppercase underline cursor-pointer min-h-[44px]"
                  >
                    Edit Message
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="text-[10px] text-gold/50 font-mono mt-8">
            {CONFIG.chapter6.disclaimer}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
