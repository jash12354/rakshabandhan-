import React from 'react';

export default function Mandala({ className = "w-64 h-64 text-gold opacity-20", animate = true }) {
  return (
    <div className={`relative flex items-center justify-center ${animate ? 'animate-[spin_120s_linear_infinite]' : ''}`}>
      <svg
        viewBox="0 0 200 200"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="100" cy="100" r="95" strokeDasharray="3 3" opacity="0.6" />
        <circle cx="100" cy="100" r="82" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="68" />
        <circle cx="100" cy="100" r="48" strokeDasharray="2 2" />
        <circle cx="100" cy="100" r="28" />
        <circle cx="100" cy="100" r="8" fill="currentColor" fillOpacity="0.3" />

        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path d="M 100 18 C 112 40, 112 62, 100 82 C 88 62, 88 40, 100 18 Z" fill="currentColor" fillOpacity="0.06" />
            <path d="M 100 18 C 112 40, 112 62, 100 82 C 88 62, 88 40, 100 18 Z" strokeWidth="0.7" />
            <line x1="100" y1="18" x2="100" y2="82" strokeDasharray="1 3" />
            <circle cx="100" cy="32" r="2.5" fill="currentColor" />
          </g>
        ))}

        {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path d="M 100 32 C 108 48, 108 68, 100 78 C 92 68, 92 48, 100 32 Z" strokeWidth="0.5" />
            <circle cx="100" cy="42" r="1.5" fill="currentColor" />
          </g>
        ))}
      </svg>
    </div>
  );
}
