import React from 'react';

export default function ChipSVG() {
  return (
    <svg
      width="300"
      height="300"
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      style={{ position: 'relative', zIndex: 1 }}
    >
      <defs>
        <radialGradient id="chip-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#253D2C" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#253D2C" stopOpacity="0" />
        </radialGradient>
        <filter id="pulse-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* Animated glow circle */}
      <circle
        cx="100"
        cy="100"
        r="95"
        fill="url(#chip-glow)"
        style={{
          filter: 'url(#pulse-glow)',
          opacity: 0.7,
          transformOrigin: 'center',
          animation: 'chipPulse 2.5s infinite alternate',
        }}
      />
      {/* Main chip body */}
      <circle cx="100" cy="100" r="90" fill="#253D2C" stroke="#1a2a1f" strokeWidth="2" />
      {/* Inner shadow for depth */}
      <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="1" />
      {/* Light gray embroidery pattern - outer ring */}
      <circle cx="100" cy="100" r="75" fill="none" stroke="#D3D3D3" strokeWidth="2" strokeDasharray="8,4" />
      {/* Light gray embroidery pattern - decorative elements */}
      <g stroke="#D3D3D3" strokeWidth="1.5" fill="none">
        {/* Ornate circular pattern */}
        <circle cx="100" cy="100" r="70" strokeDasharray="3,2" />
        <circle cx="100" cy="100" r="65" strokeDasharray="6,3" />
        {/* Inner decorative ring */}
        <circle cx="100" cy="100" r="55" strokeDasharray="4,2" />
        {/* Fancy "Chip" text */}
        <text x="100" y="105" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="bold"
          fill="#D3D3D3" stroke="#A9A9A9" strokeWidth="0.3"
          style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.5)", letterSpacing: "1px" }}
        >
          CHIP
        </text>
      </g>
      {/* Edge highlight */}
      <circle cx="100" cy="100" r="89" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
      <style>{`
        @keyframes chipPulse {
          0% { opacity: 0.7; r: 95; }
          100% { opacity: 1; r: 105; }
        }
      `}</style>
    </svg>
  );
} 