'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  variant?: 'full' | 'compact' | 'icon';
  className?: string;
  size?: number;
}

export function LuckyMonogram({ size = 42, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 hover:scale-105 ${className}`}
      aria-label="LUCKY Monogram"
    >
      <defs>
        <linearGradient id="luckyGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C5A46D" />
          <stop offset="40%" stopColor="#F4EAD4" />
          <stop offset="70%" stopColor="#C5A46D" />
          <stop offset="100%" stopColor="#8C6E3D" />
        </linearGradient>
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#C5A46D" floodOpacity="0.4" />
        </filter>
      </defs>
      {/* Outer ornamental octagon/rhombus border */}
      <polygon
        points="50,4 96,50 50,96 4,50"
        stroke="url(#luckyGoldGrad)"
        strokeWidth="2.5"
        fill="#141210"
        filter="url(#goldGlow)"
      />
      {/* Inner thin frame */}
      <polygon
        points="50,11 89,50 50,89 11,50"
        stroke="#C5A46D"
        strokeWidth="1"
        strokeOpacity="0.4"
        fill="none"
      />
      {/* Stylized Serif 'L' with calligraphic chisel flourish */}
      <path
        d="M38 27
           C38 24.5 40 23 44 23
           L46 23
           C46 25 44 32 44 48
           L44 65
           C44 69 46.5 70.5 52 70.5
           L64 70.5
           C67.5 70.5 70 69 71 65
           L72.5 65.5
           L71 74
           L33 74
           C31 74 30 72 31 70
           L34 68.5
           C37 67 38 65 38 61
           Z"
        fill="url(#luckyGoldGrad)"
      />
      {/* Goldsmith Sparkle / Diamond Accent */}
      <path
        d="M62 33 L64.5 39 L70.5 41.5 L64.5 44 L62 50 L59.5 44 L53.5 41.5 L59.5 39 Z"
        fill="url(#luckyGoldGrad)"
      />
    </svg>
  );
}

export function LuckyWordmark({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col tracking-wider select-none min-w-0 ${className}`}>
      <span className="font-serif text-lg sm:text-xl xl:text-2xl font-bold tracking-[0.2em] text-[#F8F5EF] leading-tight">
        LUCKY
      </span>
      <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.22em] xl:tracking-[0.28em] text-[#C5A46D] font-medium leading-none mt-0.5 hidden sm:block lg:hidden xl:block whitespace-nowrap">
        Goldsmith &amp; Fine Jewellery
      </span>
    </div>
  );
}

export function LuckyLogo({ variant = 'full', className = '', size = 34 }: LogoProps) {
  if (variant === 'icon') {
    return (
      <Link href="/" className={`inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-lg ${className}`} aria-label="LUCKY Home">
        <LuckyMonogram size={size} />
      </Link>
    );
  }

  return (
    <Link href="/" className={`flex items-center gap-2 sm:gap-3 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] rounded-lg ${className}`} aria-label="LUCKY Home">
      <LuckyMonogram size={size} />
      {variant === 'compact' ? (
        <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.22em] text-[#F8F5EF] group-hover:text-[#C5A46D] transition-colors">
          LUCKY
        </span>
      ) : (
        <LuckyWordmark />
      )}
    </Link>
  );
}
export default LuckyLogo;
