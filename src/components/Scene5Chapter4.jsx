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
        particleCount: 30,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#ffe599', '#d4af37', '#f59e0b']
      });
    }
  };

  return (
    <section
      id="chapter-4"
      className="relative min-h-screen w-full py-20 px-4 sm:px-8 bg-plum-950 flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <span className="text-xs uppercase tracking-[0.3em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter4.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-bold gold-gradient-text mb-4">
          {CONFIG.chapter4.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter4.subtitle}"
        </p>
        <div className="w-20 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full z-10">
        {CONFIG.chapter4.cards.map((card) => {
          const IconComponent = ICON_MAP[card.icon] || Sparkles;
          const isFlipped = flippedCards[card.id];

          return (
            <div
              key={card.id}
              className="h-80 w-full perspective-1000 cursor-pointer"
              onClick={() => handleFlip(card.id)}
            >
              <motion.div
                initial={false}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
                className="relative w-full h-full transform-style-3d"
              >
                <div className="absolute inset-0 w-full h-full glass-card-gold p-6 rounded-3xl border-gold/40 shadow-2xl flex flex-col items-center justify-between text-center backface-hidden">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mt-4">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-gold/70 block mb-1">TAP TO REVEAL</span>
                    <h3 className="text-xl font-serif font-bold gold-gradient-text">
                      {card.frontTitle}
                    </h3>
                  </div>

                  <div className="text-xs text-gold/60 font-serif flex items-center space-x-1 mb-2">
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Flip Card</span>
                  </div>
                </div>

                <div
                  className="absolute inset-0 w-full h-full bg-gradient-to-br from-burgundy-900 via-plum-900 to-plum-950 p-6 rounded-3xl border-gold shadow-2xl flex flex-col items-center justify-center text-center backface-hidden"
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <Sparkles className="w-6 h-6 text-gold mb-3" />
                  <p className="text-sm sm:text-base font-serif text-ivory leading-relaxed mb-4">
                    "{card.message}"
                  </p>
                  <span className="text-[10px] font-mono text-gold/70 uppercase tracking-widest">
                    FROM {CONFIG.brotherName.toUpperCase()}
                  </span>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
      `}</style>
    </section>
  );
}
