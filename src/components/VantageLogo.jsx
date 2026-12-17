import React from 'react';

/**
 * Brand logo mark for Vantage Business Centre matching the reference header badge.
 */
export default function VantageLogo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      {/* VB Skyline Emblem */}
      <svg
        viewBox="0 0 64 44"
        className="h-9 w-auto shrink-0"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vbBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2563eb" />
            <stop offset="100%" stopColor="#16469c" />
          </linearGradient>
        </defs>
        {/* Outer swoosh/V */}
        <path
          d="M4 8 L18 38 L27 38 L37 10 L29 10 L22.5 29 L13 8 Z"
          fill="url(#vbBlue)"
        />
        {/* B & Skyline Silhouette */}
        <path
          d="M30 8 H49 C55 8 58 11.5 58 16 C58 19.2 56.2 21.5 53.5 22.6 C57 23.6 59 26.5 59 30.2 C59 35.4 55 38 48.5 38 H29 L30 8 Z"
          fill="#1e3a8a"
        />
        {/* Subtle building cutouts inside emblem */}
        <rect x="35" y="15" width="4" height="19" fill="#60a5fa" opacity="0.85" />
        <rect x="41" y="12" width="5" height="22" fill="#93c5fd" opacity="0.9" />
        <rect x="48" y="18" width="4" height="16" fill="#60a5fa" opacity="0.85" />
        {/* Swoop underline */}
        <path
          d="M2 30 C16 42 44 43 61 33"
          fill="none"
          stroke="#1d5ec4"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-[0.06em] text-[#1d5ec4] uppercase border-b-[1.5px] border-[#1d5ec4] pb-[2px]">
          VANTAGE
        </span>
        <span className="text-[8.5px] font-bold tracking-[0.1em] text-[#1e3a8a] uppercase pt-[3px]">
          BUSINESS CENTRE
        </span>
      </div>
    </div>
  );
}
