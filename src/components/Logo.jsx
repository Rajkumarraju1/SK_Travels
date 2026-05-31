import React from 'react';

const Logo = ({ className = 'h-10', showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Premium Wings & Crown Emblem SVG */}
      <svg
        viewBox="0 0 100 100"
        className="h-full w-auto filter drop-shadow-[0_2px_8px_rgba(212,175,55,0.35)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gold Gradient */}
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF" />
            <stop offset="20%" stopColor="#F9E086" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="85%" stopColor="#AA7C11" />
            <stop offset="100%" stopColor="#7F5C08" />
          </linearGradient>
          {/* Dark Shadow */}
          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.5"/>
          </filter>
        </defs>

        {/* Central Premium Crown */}
        <path
          d="M35 30 L42.5 38 L50 25 L57.5 38 L65 30 L60 48 L40 48 Z"
          fill="url(#goldGradient)"
          filter="url(#shadow)"
        />

        {/* Left Wings */}
        <path
          d="M38 52 C22 52 14 38 12 30 C12 30 18 45 32 46 C16 46 8 36 6 26 C6 26 14 40 30 42 C14 42 6 30 4 20 C4 20 10 34 32 38 C32 38 28 62 48 62 C48 62 40 62 38 52 Z"
          fill="url(#goldGradient)"
          filter="url(#shadow)"
        />

        {/* Right Wings */}
        <path
          d="M62 52 C78 52 86 38 88 30 C88 30 82 45 68 46 C84 46 92 36 94 26 C94 26 86 40 70 42 C86 42 94 30 96 20 C96 20 90 34 68 38 C68 38 72 62 52 62 C52 62 60 62 62 52 Z"
          fill="url(#goldGradient)"
          filter="url(#shadow)"
        />

        {/* Stylized S K Core Initials */}
        <text
          x="50"
          y="76"
          fontFamily="'Playfair Display', serif"
          fontWeight="900"
          fontSize="24"
          fill="url(#goldGradient)"
          textAnchor="middle"
          letterSpacing="1"
        >
          SK
        </text>

        {/* Premium Anchor Arc */}
        <path
          d="M20 78 Q50 94 80 78"
          stroke="url(#goldGradient)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <div className="flex flex-col justify-center leading-none">
          <span className="font-serif font-black text-xl tracking-[0.2em] bg-gradient-to-r from-white via-[#F9E086] to-[#D4AF37] bg-clip-text text-transparent filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            SK TRAVELS
          </span>
          <span className="font-sans text-[8px] font-bold tracking-[0.45em] text-[#D4AF37] uppercase mt-0.5 pl-0.5">
            Travel in Comfort
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
