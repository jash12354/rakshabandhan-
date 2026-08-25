import React, { useState, useEffect } from 'react';

const CHAPTERS = [
  { id: 'intro', num: '00', title: 'Intro' },
  { id: 'chapter-1', num: '01', title: 'The Beginning' },
  { id: 'chapter-2', num: '02', title: 'Sibling Battle' },
  { id: 'chapter-3', num: '03', title: 'Memory Detective' },
  { id: 'chapter-4', num: '04', title: 'Things I Never Say' },
  { id: 'chapter-5', num: '05', title: 'Rakhi Connection' },
  { id: 'chapter-6', num: '06', title: 'Future Capsule' },
  { id: 'chapter-7', num: '07', title: 'Final Celebration' }
];

export default function ProgressNavigation() {
  const [activeChapter, setActiveChapter] = useState('intro');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (const ch of CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveChapter(ch.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end space-y-4">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => scrollToChapter(ch.id)}
              className="group flex items-center space-x-3 cursor-pointer focus:outline-none min-h-[32px]"
              aria-label={`Jump to ${ch.title}`}
            >
              <span className={`text-xs font-mono transition-all duration-300 ${
                isActive ? 'text-gold-light opacity-100 font-bold scale-110' : 'text-gold/40 opacity-0 group-hover:opacity-100'
              }`}>
                {ch.num} — {ch.title}
              </span>
              <div className={`transition-all duration-300 rounded-full border ${
                isActive
                  ? 'w-3.5 h-3.5 bg-gold border-gold-light shadow-[0_0_10px_#d4af37]'
                  : 'w-2 h-2 bg-transparent border-gold/40 group-hover:border-gold'
              }`} />
            </button>
          );
        })}
      </nav>

      <nav className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden glass-card-gold px-4 py-2 rounded-full flex items-center space-x-3 border-gold/40 shadow-xl">
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              onClick={() => scrollToChapter(ch.id)}
              className={`transition-all duration-300 rounded-full min-h-[24px] min-w-[24px] flex items-center justify-center ${
                isActive
                  ? 'w-6 h-2 bg-gold shadow-[0_0_8px_#d4af37]'
                  : 'w-2 h-2 bg-gold/30 hover:bg-gold/60'
              }`}
              aria-label={`Scroll to chapter ${ch.num}`}
            />
          );
        })}
      </nav>
    </>
  );
}
