import React from 'react';

export const Barcode = () => (
  <svg width="140" height="40" viewBox="0 0 140 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="7" height="40" fill="black" />
    <rect x="10" y="0" width="3" height="40" fill="black" />
    <rect x="16" y="0" width="6" height="40" fill="black" />
    <rect x="25" y="0" width="3" height="40" fill="black" />
    <rect x="31" y="0" width="2" height="40" fill="black" />
    <rect x="36" y="0" width="8" height="40" fill="black" />
    <rect x="47" y="0" width="3" height="40" fill="black" />
    <rect x="53" y="0" width="6" height="40" fill="black" />
    <rect x="62" y="0" width="3" height="40" fill="black" />
    <rect x="68" y="0" width="8" height="40" fill="black" />
    <rect x="79" y="0" width="5" height="40" fill="black" />
    <rect x="87" y="0" width="2" height="40" fill="black" />
    <rect x="92" y="0" width="7" height="40" fill="black" />
    <rect x="102" y="0" width="3" height="40" fill="black" />
    <rect x="108" y="0" width="8" height="40" fill="black" />
    <rect x="119" y="0" width="2" height="40" fill="black" />
    <rect x="124" y="0" width="10" height="40" fill="black" />
    <rect x="137" y="0" width="3" height="40" fill="black" />
  </svg>
);

export const TagBanner = () => (
  <svg width="220" height="34" viewBox="0 0 220 34" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 2 L2 17 L14 32 H206 L218 17 L206 2 Z" fill="none" stroke="black" strokeWidth="2" />
    <path d="M16 4 L5 17 L16 30 H204 L215 17 L204 4 Z" fill="none" stroke="black" strokeWidth="1" strokeDasharray="3 3" />
    <text x="110" y="21" textAnchor="middle" fill="black" className="italic font-serif text-[15px] tracking-widest" style={{fontWeight: 700}}>design by tanxiaofei</text>
  </svg>
);

export const CheckerBoard = () => (
  <svg width="240" height="24" viewBox="0 0 240 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <pattern id="checker" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
      <rect width="12" height="12" fill="black" />
      <rect x="12" y="12" width="12" height="12" fill="black" />
    </pattern>
    <rect width="240" height="24" fill="url(#checker)" />
  </svg>
);

export const CartoonFace = () => (
  <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="24" fill="#fcf6ec" stroke="black" strokeWidth="2.5" />
    <path d="M12 16 Q 30 -5 48 16" stroke="black" strokeWidth="2.5" fill="none" />
    <path d="M18 10 Q 30 -2 42 10" stroke="black" strokeWidth="2.5" fill="none" />
    <path d="M10 26 C 6 26 6 30 10 32" stroke="black" strokeWidth="2.5" fill="none" />
    <path d="M50 26 C 54 26 54 30 50 32" stroke="black" strokeWidth="2.5" fill="none" />
    <circle cx="20" cy="24" r="6" fill="white" stroke="black" strokeWidth="2.5" />
    <circle cx="20" cy="24" r="2" fill="black" />
    <circle cx="40" cy="24" r="6" fill="white" stroke="black" strokeWidth="2.5" />
    <circle cx="40" cy="24" r="2" fill="black" />
    <path d="M30 30 C 30 34 26 34 28 34" stroke="black" strokeWidth="2.5" fill="none" />
    <path d="M20 38 Q 30 48 40 38" fill="#F44336" stroke="black" strokeWidth="2.5" />
    <path d="M24 38 Q 30 44 36 38" fill="white" stroke="black" strokeWidth="1.5" />
  </svg>
);

export const SmileyFace = () => (
  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="28" stroke="black" strokeWidth="4" />
    <ellipse cx="22" cy="24" rx="3.5" ry="6" fill="black" />
    <ellipse cx="42" cy="24" rx="3.5" ry="6" fill="black" />
    <path d="M16 36 C 16 52 48 52 48 36" stroke="black" strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);
