import React from 'react';

export default function Diya({ className = "w-12 h-12" }) {
  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      <div className="relative mb-[-4px] flex items-center justify-center">
        <div className="absolute w-6 h-8 bg-amber-500/40 rounded-full blur-md animate-pulse" />
        <div className="w-3 h-5 bg-gradient-to-t from-orange-600 via-amber-400 to-yellow-100 rounded-full animate-bounce shadow-[0_0_12px_#f59e0b]" />
        <div className="absolute bottom-0.5 w-1.5 h-2.5 bg-white rounded-full opacity-90" />
      </div>

      <svg viewBox="0 0 60 30" className="w-full h-auto drop-shadow-[0_4px_10px_rgba(212,175,55,0.3)]">
        <defs>
          <linearGradient id="diyaGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe599" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#7a5c0b" />
          </linearGradient>
        </defs>
        <path d="M 5 10 C 15 28, 45 28, 55 10 C 40 16, 20 16, 5 10 Z" fill="url(#diyaGold)" stroke="#ffe599" strokeWidth="0.5" />
        <ellipse cx="30" cy="10" rx="25" ry="4" fill="#5c0f2b" stroke="#d4af37" strokeWidth="1" />
        <circle cx="20" cy="18" r="1" fill="#ffe599" />
        <circle cx="30" cy="21" r="1.5" fill="#ffe599" />
        <circle cx="40" cy="18" r="1" fill="#ffe599" />
      </svg>
    </div>
  );
}
