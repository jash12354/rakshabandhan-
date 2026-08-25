import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swords, RefreshCw, Trophy } from 'lucide-react';
import { CONFIG } from '../data/config';

export default function Scene3Chapter2() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState({ jash: 0, tanvi: 0 });
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showVerdict, setShowVerdict] = useState(false);

  const questions = CONFIG.chapter2.questions;
  const currentQ = questions[currentIdx];

  const handleAnswer = (person) => {
    if (selectedAnswer) return;

    setSelectedAnswer(person);
    setScores((prev) => ({
      ...prev,
      [person]: prev[person] + 1
    }));

    setTimeout(() => {
      if (currentIdx < questions.length - 1) {
        setCurrentIdx((prev) => prev + 1);
        setSelectedAnswer(null);
      } else {
        setShowVerdict(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentIdx(0);
    setScores({ jash: 0, tanvi: 0 });
    setSelectedAnswer(null);
    setShowVerdict(false);
  };

  return (
    <section
      id="chapter-2"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 bg-[#0d0312] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center max-w-3xl mx-auto mb-12 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter2.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text mb-4 flex items-center justify-center space-x-3">
          <Swords className="w-8 h-8 text-gold hidden sm:inline" />
          <span>{CONFIG.chapter2.title}</span>
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter2.subtitle}"
        </p>
        <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        <AnimatePresence mode="wait">
          {!showVerdict ? (
            <motion.div
              key={currentIdx}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4 }}
              className="glass-card-gold p-6 sm:p-10 rounded-[2.5rem] text-center border-gold/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative"
            >
              <div className="flex items-center justify-between text-xs font-mono text-gold/80 mb-6 border-b border-gold/20 pb-3">
                <span>QUESTION {currentIdx + 1} OF {questions.length}</span>
                <span className="flex items-center space-x-2">
                  <span>JASH: {scores.jash}</span>
                  <span>|</span>
                  <span>TANVI: {scores.tanvi}</span>
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif text-ivory mb-8 leading-snug font-bold">
                {currentQ.question}
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAnswer('jash')}
                  disabled={selectedAnswer !== null}
                  className={`py-4 px-6 rounded-2xl font-serif font-bold tracking-widest text-sm sm:text-base transition-all border min-h-[50px] ${
                    selectedAnswer === 'jash'
                      ? 'bg-gold text-plum-950 border-gold-light shadow-[0_0_20px_#ffe599] scale-105'
                      : 'bg-plum-900/80 text-ivory border-gold/30 hover:border-gold hover:bg-gold/10'
                  }`}
                >
                  JASH
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleAnswer('tanvi')}
                  disabled={selectedAnswer !== null}
                  className={`py-4 px-6 rounded-2xl font-serif font-bold tracking-widest text-sm sm:text-base transition-all border min-h-[50px] ${
                    selectedAnswer === 'tanvi'
                      ? 'bg-gold text-plum-950 border-gold-light shadow-[0_0_20px_#ffe599] scale-105'
                      : 'bg-plum-900/80 text-ivory border-gold/30 hover:border-gold hover:bg-gold/10'
                  }`}
                >
                  TANVI
                </motion.button>
              </div>

              <AnimatePresence>
                {selectedAnswer && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-2xl bg-burgundy-900/90 border border-gold/50 text-gold-light font-serif text-sm sm:text-base"
                  >
                    {selectedAnswer === 'jash' ? currentQ.jashResponse : currentQ.tanviResponse}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="glass-card-gold p-8 sm:p-12 rounded-[2.5rem] text-center border-gold shadow-[0_25px_60px_rgba(0,0,0,0.9)] relative"
            >
              <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold shadow-gold-glow">
                <Trophy className="w-8 h-8 text-gold" />
              </div>

              <span className="text-xs font-mono uppercase tracking-[0.25em] text-gold/80 block mb-1">
                ARENA COMPLETE
              </span>

              <h3 className="text-2xl sm:text-4xl font-serif font-extrabold gold-gradient-text mb-2">
                {CONFIG.chapter2.verdict.title}
              </h3>

              <p className="text-xl font-serif text-ivory mb-6 font-semibold">
                {CONFIG.chapter2.verdict.names}
              </p>

              <div className="grid grid-cols-3 gap-3 my-6">
                {CONFIG.chapter2.verdict.stats.map((st, i) => (
                  <div key={i} className="p-3 bg-plum-950/70 rounded-xl border border-gold/30">
                    <p className="text-xl sm:text-2xl font-serif font-extrabold text-gold">{st.value}</p>
                    <p className="text-[10px] sm:text-xs text-ivory-warm/80 font-mono mt-1">{st.label}</p>
                  </div>
                ))}
              </div>

              <p className="text-sm sm:text-base italic font-serif text-ivory-warm/90 mb-8">
                "{CONFIG.chapter2.verdict.quote}"
              </p>

              <button
                onClick={resetQuiz}
                className="gold-button-3d px-8 py-3.5 rounded-full text-plum-950 font-serif text-xs sm:text-sm font-extrabold tracking-widest uppercase transition-all flex items-center justify-center space-x-2 mx-auto cursor-pointer min-h-[48px]"
              >
                <RefreshCw className="w-4 h-4" />
                <span>REPLAY SIBLING BATTLE</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
