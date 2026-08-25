import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, CheckCircle2 } from 'lucide-react';
import { CONFIG } from '../data/config';
import Diya from './Diya';
import Rakhi3DSVG from './Rakhi3DSVG';

export default function Scene4Chapter3() {
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 160, y: 160 });
  const [unlockedScenes, setUnlockedScenes] = useState({});
  const containerRef = useRef(null);

  const scenes = CONFIG.chapter3.scenes;
  const currentScene = scenes[activeSceneIdx];

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    if (!unlockedScenes[currentScene.id]) {
      setUnlockedScenes((prev) => ({ ...prev, [currentScene.id]: true }));
    }
  };

  const renderIllustratedScene = (sceneType, isClear = false) => {
    const blurStyle = isClear ? '' : 'filter blur-lg opacity-30';

    if (sceneType === 'diya') {
      return (
        <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-burgundy-900 via-plum-950 to-burgundy-900 p-6 ${blurStyle}`}>
          <div className="flex space-x-6 items-center my-4">
            <Diya className="w-12 h-12" />
            <Diya className="w-16 h-16" />
            <Diya className="w-12 h-12" />
          </div>
          <p className="text-gold font-serif text-lg sm:text-xl font-bold text-center mt-2 gold-gradient-text">Festival Diya Lights</p>
        </div>
      );
    }

    if (sceneType === 'chai') {
      return (
        <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-royal-900 via-plum-950 to-royal-900 p-6 ${blurStyle}`}>
          <div className="relative mb-2">
            <span className="text-6xl">☕</span>
            <span className="absolute -top-3 left-3 text-gold animate-bounce text-sm">✨</span>
          </div>
          <p className="text-gold font-serif text-lg sm:text-xl font-bold text-center mt-2 gold-gradient-text">Late Night Chai & Talks</p>
        </div>
      );
    }

    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-plum-900 via-burgundy-900 to-plum-950 p-6 ${blurStyle}`}>
        <Rakhi3DSVG className="w-28 h-28" />
        <p className="text-gold font-serif text-lg sm:text-xl font-bold text-center mt-2 gold-gradient-text">Sacred Thread Promise</p>
      </div>
    );
  };

  return (
    <section
      id="chapter-3"
      className="relative min-h-screen w-full py-24 px-4 sm:px-8 bg-gradient-to-b from-[#0d0312] via-[#1a0624] to-[#0d0312] flex flex-col items-center justify-center overflow-hidden"
    >
      <div className="text-center max-w-3xl mx-auto mb-10 relative z-10">
        <span className="text-xs uppercase tracking-[0.35em] text-gold/80 font-mono block mb-2">
          CHAPTER {CONFIG.chapter3.number}
        </span>
        <h2 className="text-3xl sm:text-5xl font-serif font-extrabold gold-gradient-text mb-4">
          {CONFIG.chapter3.title}
        </h2>
        <p className="text-ivory-warm/80 font-serif text-sm sm:text-base italic">
          "{CONFIG.chapter3.subtitle}"
        </p>
        <div className="w-24 h-[1px] bg-gold/50 mx-auto mt-4" />
      </div>

      <div className="flex space-x-2 sm:space-x-4 mb-8 z-10 overflow-x-auto max-w-full pb-2">
        {scenes.map((sc, i) => (
          <button
            key={sc.id}
            onClick={() => setActiveSceneIdx(i)}
            className={`px-5 py-2.5 rounded-full font-serif text-xs sm:text-sm transition-all whitespace-nowrap flex items-center space-x-2 cursor-pointer border min-h-[44px] ${
              activeSceneIdx === i
                ? 'bg-gold text-plum-950 border-gold-light font-extrabold shadow-[0_0_20px_#ffe599]'
                : 'bg-plum-900/60 text-ivory-warm/80 border-gold/20 hover:border-gold'
            }`}
          >
            <span>{sc.badge}</span>
            {unlockedScenes[sc.id] && <CheckCircle2 className="w-4 h-4 text-emerald-400 inline" />}
          </button>
        ))}
      </div>

      <div className="max-w-xl w-full relative z-10">
        <div
          ref={containerRef}
          onMouseMove={handlePointerMove}
          onTouchStart={(e) => {
            if (e.touches[0]) {
              handlePointerMove(e.touches[0]);
            }
          }}
          onTouchMove={(e) => {
            if (e.touches[0]) {
              handlePointerMove(e.touches[0]);
            }
          }}
          className="relative w-full h-80 sm:h-96 rounded-[2.5rem] overflow-hidden glass-card-gold border-gold/50 shadow-[0_25px_60px_rgba(0,0,0,0.9)] cursor-crosshair touch-none select-none"
        >
          {renderIllustratedScene(currentScene.sceneType, false)}

          {/* 3D Magnifying Glass Frame */}
          <div
            className="absolute pointer-events-none rounded-full border-4 border-gold shadow-[0_0_35px_rgba(212,175,55,0.9)] overflow-hidden"
            style={{
              width: '160px',
              height: '160px',
              left: `${mousePos.x - 80}px`,
              top: `${mousePos.y - 80}px`
            }}
          >
            <div
              className="absolute w-[800px] h-[600px]"
              style={{
                left: `-${mousePos.x - 80}px`,
                top: `-${mousePos.y - 80}px`
              }}
            >
              {renderIllustratedScene(currentScene.sceneType, true)}
            </div>
          </div>

          <div className="absolute top-4 left-4 glass-card px-4 py-2 rounded-full text-xs font-serif text-gold flex items-center space-x-2 border-gold/30">
            <Search className="w-3.5 h-3.5 animate-pulse" />
            <span>{CONFIG.chapter3.promptText}</span>
          </div>
        </div>

        <AnimatePresence>
          {unlockedScenes[currentScene.id] && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 glass-card-gold p-6 sm:p-8 rounded-3xl border-gold/50 text-center relative shadow-2xl"
            >
              <div className="flex items-center justify-center space-x-2 text-gold text-xs font-mono uppercase tracking-widest mb-2">
                <Sparkles className="w-4 h-4 text-gold animate-spin" />
                <span>Memory Unlocked ✨</span>
              </div>

              <h4 className="text-xl sm:text-2xl font-serif font-extrabold text-ivory mb-2">
                {currentScene.storyTitle}
              </h4>

              <p className="text-sm text-ivory-warm/80 font-sans mb-4 leading-relaxed">
                {currentScene.description}
              </p>

              <p className="text-xs sm:text-sm italic font-serif text-gold-light font-semibold">
                "{currentScene.quote}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
