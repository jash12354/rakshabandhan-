import React from 'react';

export default function Rakhi3DSVG({ className = "w-32 h-32", glow = true, interactive = false }) {
  return (
    <div className={`relative flex items-center justify-center ${className} group`}>
      {glow && (
        <div className="absolute inset-0 bg-gradient-to-r from-gold/30 via-amber-500/20 to-burgundy-900/30 rounded-full blur-2xl animate-pulse pointer-events-none" />
      )}
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full relative z-10 drop-shadow-[0_15px_25px_rgba(0,0,0,0.8)] transition-transform duration-500 group-hover:scale-105"
      >
        <defs>
          <linearGradient id="goldShine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff8e1" />
            <stop offset="35%" stopColor="#ffe599" />
            <stop offset="70%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#805d00" />
          </linearGradient>

          <radialGradient id="rubyCore" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="40%" stopColor="#c1121f" />
            <stop offset="80%" stopColor="#780000" />
            <stop offset="100%" stopColor="#300000" />
          </radialGradient>

          <filter id="depthShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000" floodOpacity="0.7"/>
          </filter>

          <filter id="goldGlowFilter">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        {/* Realistic Twisted Red & Gold Silk Thread */}
        <path d="M -10 100 Q 40 85, 100 100 Q 160 115, 210 100" stroke="url(#goldShine)" strokeWidth="7" fill="none" strokeLinecap="round" filter="url(#depthShadow)"/>
        <path d="M -10 100 Q 40 115, 100 100 Q 160 85, 210 100" stroke="#a4133c" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M -10 100 Q 40 100, 100 100 Q 160 100, 210 100" stroke="#fff8e1" strokeWidth="1.5" strokeDasharray="4 8" fill="none" strokeLinecap="round"/>

        {/* Outer Beaded Gold Ring */}
        <circle cx="100" cy="100" r="62" fill="none" stroke="url(#goldShine)" strokeWidth="3" filter="url(#depthShadow)"/>
        {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220, 240, 260, 280, 300, 320, 340].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = 100 + 62 * Math.cos(rad);
          const y = 100 + 62 * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r="3" fill={i % 2 === 0 ? "#ffe599" : "#a4133c"} stroke="#574500" strokeWidth="0.5"/>;
        })}

        {/* Main Layered Floral Petals */}
        <g filter="url(#depthShadow)">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
            <path
              key={i}
              d="M 100 100 C 118 60, 128 60, 100 38 C 72 60, 82 60, 100 100 Z"
              fill={i % 2 === 0 ? "url(#goldShine)" : "#5c0f2b"}
              stroke="#ffe599"
              strokeWidth="0.8"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </g>

        {/* Secondary Inner Petals Layer */}
        <g filter="url(#depthShadow)">
          {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((angle, i) => (
            <path
              key={i}
              d="M 100 100 C 112 70, 118 70, 100 52 C 82 70, 88 70, 100 100 Z"
              fill={i % 2 === 0 ? "#780000" : "url(#goldShine)"}
              stroke="#fff8e1"
              strokeWidth="0.5"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </g>

        {/* Inner Gold Frame */}
        <circle cx="100" cy="100" r="30" fill="#1a0924" stroke="url(#goldShine)" strokeWidth="2.5" filter="url(#depthShadow)"/>

        {/* Central Ruby Gemstone */}
        <circle cx="100" cy="100" r="20" fill="url(#rubyCore)" stroke="#ffe599" strokeWidth="1.5"/>
        <ellipse cx="94" cy="92" rx="6" ry="3.5" fill="#ffffff" fillOpacity="0.75" transform="rotate(-20 94 92)"/>
      </svg>
    </div>
  );
}
