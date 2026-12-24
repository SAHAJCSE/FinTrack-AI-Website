import React from 'react';

export const BRAND_LOGO_SRC = '/assets/aistudio/1000091646__1__8b678b6f.png';

interface BrandLogoProps {
  className?: string;
  surface?: 'light' | 'dark' | 'bare';
}

/**
 * Displays the transparent FinTrack AI mark zoomed tightly around the green
 * geometric "F" ribbon and sparkles (source is 2048x2048 RGBA with alpha 0
 * background; mark center is 49.61% X / 50.56% Y, span 56.2% x 59.3%).
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = 'w-8 h-8',
}) => {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden shrink-0 ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="FinTrack AI logo"
        className="w-full h-full object-contain select-none translate-x-[0.4%] -translate-y-[0.55%] scale-[1.55]"
        draggable={false}
      />
    </span>
  );
};
