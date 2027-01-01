import React from 'react';

interface CoiffureStrandSeamProps {
  side?: 'right' | 'bottom';
  variant?: 'forest' | 'white';
  className?: string;
}

/**
 * Big green half-ciseau (precision barber/coiffure half-scissor) SVG shape:
 * narrow honed upper blade, gold pivot screw medallion, hollow ergonomic handle ring,
 * and sculpted pinky-rest tang.
 */
const HalfScissorShape: React.FC<{
  className?: string;
  showWhiteBackdrop?: boolean;
}> = ({ className = '', showWhiteBackdrop = false }) => (
  <svg
    viewBox="0 0 120 600"
    preserveAspectRatio="none"
    aria-hidden="true"
    className={className}
  >
    {/* For CoursesView cards: crisp white backing on the right side so the big green half-ciseau pops against the photo seam */}
    {showWhiteBackdrop && (
      <path
        d="M 24 0 L 120 0 L 120 600 L 0 600 L 0 560 C 30 550, 48 518, 48 468 C 48 418, 30 374, 24 352 Z"
        fill="#FFFFFF"
      />
    )}

    {/* Soft warm ivory metallic shadow rim behind the big green half-scissor */}
    <path
      d="M 0 0 L 30 0 L 42 22 C 52 130, 58 245, 60 350 C 98 370, 114 416, 112 468 C 110 520, 88 554, 56 566 C 74 578, 92 588, 102 600 L 0 600 Z"
      fill="#F6F4ED"
      fillOpacity="0.28"
    />

    {/* Big Forest Green (#103B30) Half-Ciseau body with true hollow handle ring */}
    <path
      fillRule="evenodd"
      d="M 0 0 L 22 0 L 34 24 C 44 132, 50 246, 52 350 C 90 368, 106 416, 104 468 C 102 520, 80 554, 48 566 C 68 578, 86 588, 96 600 L 0 600 Z M 52 404 C 34 404, 22 432, 22 468 C 22 504, 34 530, 54 530 C 72 530, 84 502, 84 468 C 84 434, 72 404, 52 404 Z"
      fill="#103B30"
    />

    {/* Honed specular steel bevel along the scissor blade */}
    <path
      d="M 14 0 L 22 0 L 34 24 C 44 132, 50 246, 52 350 L 34 350 C 32 246, 26 132, 14 0 Z"
      fill="#F6F4ED"
      fillOpacity="0.14"
    />

    {/* Continuous golden cutting edge + handle ring outline */}
    <path
      d="M 22 0 L 34 24 C 44 132, 50 246, 52 350 C 90 368, 106 416, 104 468 C 102 520, 80 554, 48 566 C 68 578, 86 588, 96 600"
      fill="none"
      stroke="#B99A53"
      strokeWidth="2"
      strokeOpacity="0.95"
      vectorEffect="nonScalingStroke"
    />

    {/* Inner handle ring gold rim */}
    <path
      d="M 52 404 C 34 404, 22 432, 22 468 C 22 504, 34 530, 54 530 C 72 530, 84 502, 84 468 C 84 434, 72 404, 52 404 Z"
      fill="none"
      stroke="#B99A53"
      strokeWidth="1.7"
      strokeOpacity="0.9"
      vectorEffect="nonScalingStroke"
    />

    {/* Precision gold pivot screw */}
    <circle cx="28" cy="350" r="8" fill="#B99A53" stroke="#F6F4ED" strokeWidth="1.2" />
    <circle cx="28" cy="350" r="3.2" fill="#103B30" />
  </svg>
);

/**
 * Resting ambient Big Green Half-Ciseau seam divider
 * for Coiffure femme & Coiffure homme formations.
 */
export const CoiffureStrandSeam: React.FC<CoiffureStrandSeamProps> = ({
  side = 'right',
  variant = 'forest',
  className = '',
}) => {
  if (side === 'bottom') {
    return (
      <svg
        viewBox="0 0 600 96"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none select-none w-full h-14 ${className}`}
      >
        {/* Card white background seam underneath */}
        <path
          d="M 0 96 L 0 72 L 600 72 L 600 96 Z"
          fill="#FFFFFF"
        />
        {/* Horizontal Big Green Half-Ciseau along mobile portrait bottom */}
        <path
          fillRule="evenodd"
          d="M 0 96 L 0 74 L 24 62 C 132 52, 246 46, 350 44 C 368 12, 416 0, 468 2 C 520 4, 554 22, 566 50 C 578 34, 588 18, 600 10 L 600 96 Z M 404 46 C 404 62, 432 72, 468 72 C 504 72, 530 62, 530 44 C 530 28, 502 18, 468 18 C 434 18, 404 28, 404 46 Z"
          fill="#103B30"
        />
        <path
          d="M 0 74 L 24 62 C 132 52, 246 46, 350 44 C 368 12, 416 0, 468 2 C 520 4, 554 22, 566 50 C 578 34, 588 18, 600 10"
          fill="none"
          stroke="#B99A53"
          strokeWidth="1.9"
          strokeOpacity="0.95"
          vectorEffect="nonScalingStroke"
        />
        <path
          d="M 404 46 C 404 62, 432 72, 468 72 C 504 72, 530 62, 530 44 C 530 28, 502 18, 468 18 C 434 18, 404 28, 404 46 Z"
          fill="none"
          stroke="#B99A53"
          strokeWidth="1.6"
          strokeOpacity="0.88"
          vectorEffect="nonScalingStroke"
        />
        <circle cx="350" cy="64" r="7" fill="#B99A53" stroke="#F6F4ED" strokeWidth="1.2" />
        <circle cx="350" cy="64" r="2.8" fill="#103B30" />
      </svg>
    );
  }

  return (
    <HalfScissorShape
      showWhiteBackdrop={variant === 'white'}
      className={`pointer-events-none select-none animate-coiffure-silk-float ${className}`}
    />
  );
};

interface CoiffureStrandSweepProps {
  /** Solid cover mode for initial card reveals with no previous portrait */
  solidTrail?: boolean;
}

/**
 * Big Green Half-Ciseau sweep transition moving right -> left across the portrait.
 */
export const CoiffureStrandSweep: React.FC<CoiffureStrandSweepProps> = ({
  solidTrail = false,
}) => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="wave-transition-layer pointer-events-none absolute inset-0 overflow-hidden z-30"
    >
      {/* Trailing Ivory Metallic Steel Sheen Blade (#F6F4ED) */}
      <div
        className={`absolute inset-y-0 left-0 w-full z-[1] animate-coiffure-trail-2 ${
          solidTrail ? 'bg-[#F6F4ED]' : ''
        }`}
      >
        <svg
          viewBox="0 0 120 600"
          preserveAspectRatio="none"
          className="absolute -top-6 -bottom-6 left-[calc(100%-2px)] h-[calc(100%+3rem)] w-[94px] sm:w-[116px] animate-coiffure-silk-flow"
        >
          <path
            fillRule="evenodd"
            d="M 0 0 L 24 0 L 38 24 C 48 132, 54 246, 56 350 C 94 368, 110 416, 108 468 C 106 520, 84 554, 52 566 C 72 578, 90 588, 100 600 L 0 600 Z M 56 404 C 38 404, 26 432, 26 468 C 26 504, 38 530, 58 530 C 76 530, 88 502, 88 468 C 88 434, 76 404, 56 404 Z"
            fill="#F6F4ED"
          />
          <path
            d="M 24 0 L 38 24 C 48 132, 54 246, 56 350 C 94 368, 110 416, 108 468 C 106 520, 84 554, 52 566 C 72 578, 90 588, 100 600"
            fill="none"
            stroke="#B99A53"
            strokeWidth="2"
            strokeOpacity="0.9"
            vectorEffect="nonScalingStroke"
          />
        </svg>
      </div>

      {/* Trailing Deep Emerald Half-Ciseau Shadow (#184E40) */}
      <div
        className={`absolute inset-y-0 left-0 w-full z-[2] animate-coiffure-trail-1 ${
          solidTrail ? 'bg-[#184E40]' : ''
        }`}
      >
        <svg
          viewBox="0 0 120 600"
          preserveAspectRatio="none"
          className="absolute -top-6 -bottom-6 left-[calc(100%-2px)] h-[calc(100%+3rem)] w-[88px] sm:w-[108px] animate-coiffure-silk-flow"
        >
          <path
            fillRule="evenodd"
            d="M 0 0 L 22 0 L 34 24 C 44 132, 50 246, 52 350 C 90 368, 106 416, 104 468 C 102 520, 80 554, 48 566 C 68 578, 86 588, 96 600 L 0 600 Z M 52 404 C 34 404, 22 432, 22 468 C 22 504, 34 530, 54 530 C 72 530, 84 502, 84 468 C 84 434, 72 404, 52 404 Z"
            fill="#184E40"
          />
          <path
            d="M 22 0 L 34 24 C 44 132, 50 246, 52 350 C 90 368, 106 416, 104 468 C 102 520, 80 554, 48 566 C 68 578, 86 588, 96 600"
            fill="none"
            stroke="#F6F4ED"
            strokeWidth="1.5"
            strokeOpacity="0.6"
            vectorEffect="nonScalingStroke"
          />
        </svg>
      </div>

      {/* Leading Big Forest Green Half-Ciseau (#103B30) + Gold Pivot & Blade Edge */}
      <div
        className={`absolute inset-y-0 left-0 w-full z-[3] animate-coiffure-curtain-exit ${
          solidTrail ? 'bg-[#103B30]' : ''
        }`}
      >
        <HalfScissorShape className="absolute -top-6 -bottom-6 left-[calc(100%-2px)] h-[calc(100%+3rem)] w-[82px] sm:w-[100px] animate-coiffure-silk-flow" />
      </div>
    </div>
  );
};
