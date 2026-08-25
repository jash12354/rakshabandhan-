import React, { useEffect, useState } from 'react';

export default function MarigoldPetals({ count = 15, active = true }) {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    if (!active) {
      setPetals([]);
      return;
    }

    const items = Array.from({ length: count }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 12 + 8,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 5,
      rotation: Math.random() * 360,
      color: i % 3 === 0 ? '#f59e0b' : i % 3 === 1 ? '#ea580c' : '#d97706'
    }));
    setPetals(items);
  }, [count, active]);

  if (!active || petals.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute top-[-20px] opacity-80"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size * 1.2}px`,
            backgroundColor: petal.color,
            borderRadius: '50% 0 50% 50%',
            transform: `rotate(${petal.rotation}deg)`,
            animation: `fall ${petal.duration}s linear ${petal.delay}s infinite`,
            boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
          }}
        />
      ))}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px) rotate(0deg) translateX(0px);
            opacity: 0.8;
          }
          50% {
            transform: translateY(50vh) rotate(180deg) translateX(25px);
            opacity: 0.9;
          }
          100% {
            transform: translateY(105vh) rotate(360deg) translateX(-25px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
