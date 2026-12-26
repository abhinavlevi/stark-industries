import React from 'react';

interface BrandMarkProps {
  className?: string;
  themeColor?: 'navy' | 'white' | 'cyan';
  variant?: 'stacked' | 'horizontal';
  priority?: boolean;
}

/**
 * Stark Industries brandmark rendered with explicit intrinsic dimensions
 * for zero layout shift and fast LCP discovery.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  themeColor = 'white',
  variant = 'stacked',
  priority = false,
}) => {
  const isHorizontal = variant === 'horizontal';
  const logoSrc = isHorizontal
    ? themeColor === 'navy'
      ? '/presets/stark_logo_horiz_navy.png'
      : '/presets/stark_logo_horiz_white.png'
    : themeColor === 'navy'
    ? '/presets/stark_logo_stacked_navy.png'
    : '/presets/stark_logo_stacked_white.png';

  const naturalWidth = isHorizontal ? 1034 : 393;
  const naturalHeight = isHorizontal ? 116 : 128;

  return (
    <span className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={logoSrc}
        alt="Stark Industries logo"
        width={naturalWidth}
        height={naturalHeight}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : undefined}
        className="w-full h-auto object-contain pointer-events-none select-none"
      />
    </span>
  );
};
