import React from 'react';

interface PastryWaveSeamProps {
  /** Position of the wavy seam dividing left content and right media */
  side?: 'right' | 'bottom';
  className?: string;
}

/**
 * Resting ambient creamy wave seam (matches IntroSplash aesthetic)
 * used on Pâtisserie and Gâteau traditionnel formations.
 */
export const PastryWaveSeam: React.FC<PastryWaveSeamProps> = ({
  side = 'right',
  className = '',
}) => {
  if (side === 'bottom') {
    return (
      <svg
        viewBox="0 0 600 44"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none select-none w-full h-7 ${className}`}
      >
        <path
          d="M 0 44 L 0 22 C 60 2, 120 4, 180 22 S 300 42, 360 20 S 480 2, 540 24 L 600 18 L 600 44 Z"
          fill="#F6F4ED"
          fillOpacity="0.6"
        />
        <path
          d="M 0 44 L 0 28 C 60 10, 120 12, 180 28 S 300 44, 360 26 S 480 10, 540 30 L 600 24 L 600 44 Z"
          fill="#FFFFFF"
        />
        <path
          d="M 0 28 C 60 10, 120 12, 180 28 S 300 44, 360 26 S 480 10, 540 30 L 600 24"
          fill="none"
          stroke="#B99A53"
          strokeWidth="1.75"
          strokeOpacity="0.85"
          vectorEffect="nonScalingStroke"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 70 600"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none animate-wave-ambient-float ${className}`}
    >
      {/* Warm cream secondary fold ahead of the green panel */}
      <path
        d="M 0 0 L 42 0 C 66 50, 68 100, 44 150 S 20 250, 46 300 S 68 400, 42 450 S 20 535, 48 600 L 0 600 Z"
        fill="#F6F4ED"
        fillOpacity="0.34"
      />
      {/* Main Forest Green pastry wave extending out from the left edge */}
      <path
        d="M 0 0 L 30 0 C 54 50, 56 100, 32 150 S 8 250, 34 300 S 56 400, 30 450 S 10 535, 38 600 L 0 600 Z"
        fill="#103B30"
      />
      {/* Gold piping contour */}
      <path
        d="M 30 0 C 54 50, 56 100, 32 150 S 8 250, 34 300 S 56 400, 30 450 S 10 535, 38 600"
        fill="none"
        stroke="#B99A53"
        strokeWidth="1.75"
        strokeOpacity="0.9"
        vectorEffect="nonScalingStroke"
      />
    </svg>
  );
};

interface PastryWaveSweepProps {
  /** Solid cream cover mode for initial card reveals with no previous image */
  solidTrail?: boolean;
}

/**
 * Synchronized layered stepped-wave sweep moving right -> left.
 * Pairs pixel-for-pixel with `.animate-wave-sweep-out` on the outgoing photo.
 */
export const PastryWaveSweep: React.FC<PastryWaveSweepProps> = ({ solidTrail = false }) => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="wave-transition-layer pointer-events-none absolute inset-0 overflow-hidden z-30"
    >
      {/* Trailing Warm Cream wave (#F6F4ED) */}
      <div
        className={`absolute inset-y-0 left-0 w-full z-[1] animate-wave-trail-2 ${
          solidTrail ? 'bg-[#F6F4ED]' : ''
        }`}
      >
        <svg
          viewBox="0 0 90 600"
          preserveAspectRatio="none"
          className="absolute -top-6 -bottom-6 left-[calc(100%-2px)] h-[calc(100%+3rem)] w-[72px] sm:w-[88px] animate-wave-ripple"
        >
          <path
            d="M 0 0 L 42 0 C 76 50, 78 100, 46 150 S 14 250, 48 300 S 80 400, 44 450 S 18 530, 52 600 L 0 600 Z"
            fill="#F6F4ED"
          />
          <path
            d="M 42 0 C 76 50, 78 100, 46 150 S 14 250, 48 300 S 80 400, 44 450 S 18 530, 52 600"
            fill="none"
            stroke="#B99A53"
            strokeWidth="2"
            strokeOpacity="0.85"
            vectorEffect="nonScalingStroke"
          />
        </svg>
      </div>

      {/* Trailing Deep Sage wave (#184E40) */}
      <div
        className={`absolute inset-y-0 left-0 w-full z-[2] animate-wave-trail-1 ${
          solidTrail ? 'bg-[#184E40]' : ''
        }`}
      >
        <svg
          viewBox="0 0 90 600"
          preserveAspectRatio="none"
          className="absolute -top-6 -bottom-6 left-[calc(100%-2px)] h-[calc(100%+3rem)] w-[66px] sm:w-[82px] animate-wave-ripple"
        >
          <path
            d="M 0 0 L 46 0 C 78 46, 76 96, 44 146 S 16 240, 50 290 S 78 390, 42 440 S 20 520, 54 600 L 0 600 Z"
            fill="#184E40"
          />
          <path
            d="M 46 0 C 78 46, 76 96, 44 146 S 16 240, 50 290 S 78 390, 42 440 S 20 520, 54 600"
            fill="none"
            stroke="#F6F4ED"
            strokeWidth="1.5"
            strokeOpacity="0.6"
            vectorEffect="nonScalingStroke"
          />
        </svg>
      </div>

      {/* Leading Forest Green wave crest (#103B30) */}
      <div
        className={`absolute inset-y-0 left-0 w-full z-[3] animate-wave-curtain-exit ${
          solidTrail ? 'bg-[#103B30]' : ''
        }`}
      >
        <svg
          viewBox="0 0 90 600"
          preserveAspectRatio="none"
          className="absolute -top-6 -bottom-6 left-[calc(100%-2px)] h-[calc(100%+3rem)] w-[60px] sm:w-[76px] animate-wave-ripple"
        >
          <path
            d="M 0 0 L 54 0 C 84 46, 86 96, 56 146 S 28 240, 58 290 S 86 390, 54 440 S 28 520, 62 600 L 0 600 Z"
            fill="#F6F4ED"
            fillOpacity="0.32"
          />
          <path
            d="M 0 0 L 42 0 C 72 46, 74 96, 46 146 S 18 240, 48 290 S 76 390, 42 440 S 18 520, 52 600 L 0 600 Z"
            fill="#103B30"
          />
          <path
            d="M 42 0 C 72 46, 74 96, 46 146 S 18 240, 48 290 S 76 390, 42 440 S 18 520, 52 600"
            fill="none"
            stroke="#B99A53"
            strokeWidth="1.75"
            strokeOpacity="0.9"
            vectorEffect="nonScalingStroke"
          />
        </svg>
      </div>
    </div>
  );
};
