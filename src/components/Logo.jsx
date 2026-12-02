import React from 'react';

export function LogoMark({ className = 'h-10 w-10' }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Industrial Shield */}
      <path
        d="M32 4L57 15.5V35.5C57 48.2 46.2 56.8 32 60.5C17.8 56.8 7 48.2 7 35.5V15.5L32 4Z"
        fill="#151921"
        stroke="#F97316"
        strokeWidth="2.5"
      />
      {/* Inner Beveled Steel Frame */}
      <path
        d="M32 9.5L51.5 18.5V35C51.5 44.8 43 51.8 32 54.8C21 51.8 12.5 44.8 12.5 35V18.5L32 9.5Z"
        fill="#0D1015"
        stroke="#272D38"
        strokeWidth="1.5"
      />
      {/* Precision M-Frame / Anvil Monogram */}
      <path
        d="M18.5 41.5V21.5L26.5 31.5L32 21L37.5 31.5L45.5 21.5V41.5"
        stroke="#F4F4F5"
        strokeWidth="3.6"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Welding Arc / Anvil Base Accent */}
      <path
        d="M22 46.5H42"
        stroke="#F97316"
        strokeWidth="3"
        strokeLinecap="square"
      />
      {/* Corner Sparks */}
      <circle cx="32" cy="14.5" r="1.5" fill="#F97316" />
    </svg>
  );
}

export default function Logo({ compact = false, className = '' }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <LogoMark className={compact ? 'h-9 w-9 shrink-0' : 'h-10 w-10 sm:h-11 sm:w-11 shrink-0'} />
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-extrabold tracking-wider uppercase text-white">
          Maverick
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-orange-500 mt-0.5">
          Metalworks
        </span>
      </div>
    </div>
  );
}
