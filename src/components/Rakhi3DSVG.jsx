import React from 'react';

export default function Rakhi3DSVG({ className = "w-32 h-32", glow = true }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {glow && (
        <div className="absolute inset-0 bg-gold/30 rounded-full blur-xl animate-pulse" />
      )}
      <svg viewBox="0 0 200 200" className="w-full h-full relative z-10 drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]">
        <defs>
          <linearGradient id="rakhiGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3d1" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#805d00" />
          </linearGradient>

          <radialGradient id="gemRed" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="50%" stopColor="#a4133c" />
            <stop offset="100%" stopColor="#590d22" />
          </radialGradient>

          <filter id="shadow3d">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000" floodOpacity="0.5"/>
          </filter>
        </defs>

        <path d="M 0 100 Q 50 90, 100 100 Q 150 110, 200 100" stroke="url(#rakhiGoldGrad)" strokeWidth="6" fill="none" strokeLinecap="round"/>
        <path d="M 0 100 Q 50 110, 100 100 Q 150 90, 200 100" stroke="#a4133c" strokeWidth="3" fill="none" strokeLinecap="round"/>

        <circle cx="100" cy="100" r="55" fill="none" stroke="url(#rakhiGoldGrad)" strokeWidth="3" filter="url(#shadow3d)"/>
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = 100 + 55 * Math.cos(rad);
          const y = 100 + 55 * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r="4" fill={i % 2 === 0 ? "#ffe599" : "#a4133c"} stroke="#805d00" strokeWidth="0.5"/>;
        })}

        <g filter="url(#shadow3d)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <path
              key={i}
              d="M 100 100 C 115 65, 130 65, 100 45 C 70 65, 85 65, 100 100 Z"
              fill={i % 2 === 0 ? "url(#rakhiGoldGrad)" : "#5c0f2b"}
              stroke="#ffe599"
              strokeWidth="1"
              transform={`rotate(${angle} 100 100)`}
            />
          ))}
        </g>

        <circle cx="100" cy="100" r="28" fill="#1a0924" stroke="url(#rakhiGoldGrad)" strokeWidth="2"/>
        <circle cx="100" cy="100" r="18" fill="url(#gemRed)" stroke="#ffe599" strokeWidth="1.5"/>
        <ellipse cx="95" cy="94" rx="5" ry="3" fill="#ffffff" fillOpacity="0.7"/>
      </svg>
    </div>
  );
}
