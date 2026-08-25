import React from 'react';

export default function Mandala({ className = "w-64 h-64 text-gold opacity-20", animate = true }) {
  return (
    <div className={`relative flex items-center justify-center ${animate ? 'animate-[spin_90s_linear_infinite]' : ''}`}>
      <svg
        viewBox="0 0 200 200"
        className={className}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <circle cx="100" cy="100" r="95" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="80" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="65" />
        <circle cx="100" cy="100" r="45" strokeDasharray="2 2" />
        <circle cx="100" cy="100" r="25" />
        <circle cx="100" cy="100" r="8" fill="currentColor" fillOpacity="0.3" />

        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path d="M 100 20 C 110 40, 110 60, 100 80 C 90 60, 90 40, 100 20 Z" fill="currentColor" fillOpacity="0.05" />
            <path d="M 100 20 C 110 40, 110 60, 100 80 C 90 60, 90 40, 100 20 Z" strokeWidth="0.7" />
            <line x1="100" y1="20" x2="100" y2="80" strokeDasharray="1 3" />
            <circle cx="100" cy="35" r="2" fill="currentColor" />
          </g>
        ))}

        {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((angle, i) => (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path d="M 100 35 C 106 50, 106 65, 100 75 C 94 65, 94 50, 100 35 Z" strokeWidth="0.5" />
            <circle cx="100" cy="45" r="1.5" fill="currentColor" />
          </g>
        ))}
      </svg>
    </div>
  );
}
