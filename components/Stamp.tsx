
import React, { useState } from 'react';

interface StampProps {
  label: string;
  color?: string;
}

const Stamp: React.FC<StampProps> = ({ label, color = "rgba(185, 28, 28, 0.6)" }) => {
  const [rotation] = useState(() => (Math.random() - 0.5) * 30);
  
  return (
    <div
      className="inline-block border-4 rounded-md px-3 py-1 font-['Courier_Prime'] font-bold text-lg pointer-events-none select-none"
      style={{ 
        borderColor: color, 
        color: color,
        transform: `rotate(${rotation}deg)`,
        boxShadow: `inset 0 0 10px ${color}`
      }}
    >
      <div className="relative">
        {/* Ink splatter effect simulation */}
        <div className="absolute -inset-1 opacity-20 pointer-events-none" style={{ backgroundColor: color, filter: 'url(#filter-noise)' }} />
        <span className="relative z-10">{label}</span>
      </div>
      
      <svg style={{ display: 'none' }}>
        <filter id="filter-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          <feDisplacementMap in="SourceGraphic" scale="2" />
        </filter>
      </svg>
    </div>
  );
};

export default Stamp;
