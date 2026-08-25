import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Crown, Laugh, HeartHandshake, RotateCcw } from 'lucide-react';
import { CONFIG } from '../data/config';

const ICON_MAP = {
  Sparkles,
  Crown,
  Laugh,
  HeartHandshake
};

export default function Scene5Chapter4() {
  const [flippedCards, setFlippedCards] = useState({});

  const handleFlip = (cardId) => {
    const isAlreadyFlipped = flippedCards[cardId];
    setFlippedCards((prev) => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));

    if (!isAlreadyFlipped) {
      confetti({
        particleCount: 35,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#ffe599', '#d4af37', '#f59e0b']
      });
    }
  };

  return (
    <section
      id="chapter-4"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 bg-[#0d0312] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter4.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text mb-4">
          {CONFIG.chapter4.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter4.subtitle}"
        </p>
        <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full z-10">
        {CONFIG.chapter4.cards.map((card) => {
          const IconComponent = ICON_MAP[card.icon] || Sparkles;
          const isFlipped = flippedCards[card.id];

          return (
            <div
              key={card.id}
              className="h-84 w-full perspective-1000 cursor-pointer"
              onClick={() => handleFlip(card.id)}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
                className="relative w-full h-full transform-style-3d"
              >
                {/* FRONT */}
                <div className="absolute inset-0 w-full h-full glass-card-gold p-6 rounded-[2rem] border-gold/50 shadow-[0_20px_40px_rgba(0,0,0,0.7)] flex flex-col items-center justify-between text-center backface-hidden">
                  <div className="w-14 h-14 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-gold mt-4 shadow-gold-glow">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono tracking-[0.2em] text-gold/80 block mb-1">TAP TO REVEAL</span>
                    <h3 className="text-xl font-serif font-extrabold gold-gradient-text">
                      {card.frontTitle}
                    </h3>
                  </div>

                  <div className="text-xs text-gold/70 font-serif flex items-center space-x-1.5 mb-2 font-semibold">
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Flip Card</span>
                  </div>
                </div>

                {/* BACK */}
                <div
                  className="absolute inset-0 w-full h-full bg-gradient-to-br from-burgundy-900 via-plum-900 to-[#0d0312] p-6 rounded-[2rem] border-gold shadow-[0_20px_40px_rgba(0,0,0,0.9)] flex flex-col items-center justify-center text-center backface-hidden"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <Sparkles className="w-6 h-6 text-gold mb-3 animate-spin" />
                  <p className="text-sm sm:text-base font-serif text-ivory leading-relaxed mb-4 font-medium">
                    "{card.message}"
                  </p>
                  <span className="text-[10px] font-mono text-gold/80 uppercase tracking-widest font-bold">
                    FROM {CONFIG.brotherName.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
