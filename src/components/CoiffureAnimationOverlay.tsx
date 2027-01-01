import React from 'react';

interface CoiffureStrandSweepProps {
  /** Solid cover mode for initial card reveals with no previous portrait */
  solidTrail?: boolean;
}

/**
 * Complete two-blade Forest Green & Gold barber scissor transition rising from
 * the bottom edge, snipping shut as it climbs to cut away the outgoing photo.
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
      {/* Solid Forest Green cover curtain for initial card reveals (cut away bottom -> top) */}
      {solidTrail && (
        <div className="absolute inset-0 bg-[#103B30] z-[1] animate-coiffure-comb-out">
          <div className="absolute inset-0 bg-gradient-to-t from-[#F6F4ED]/12 via-transparent to-transparent" />
        </div>
      )}

      {/* Rising cut plane synced 1:1 with the bottom-up photo clip */}
      <div className="absolute inset-0 z-[2] animate-coiffure-scissor-climb">
        {/* Crisp horizontal gold & ivory cut edge slicing upward */}
        <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#B99A53] to-transparent opacity-95 shadow-[0_0_8px_rgba(185,154,83,0.65)]" />
        {/* Soft shadow cast onto the newly uncovered picture below the cut line */}
        <div className="absolute top-full inset-x-0 h-5 bg-gradient-to-b from-[#0A261E]/38 to-transparent" />

        {/* Complete Articulated Forest Green (#103B30) & Gold (#B99A53) Scissor */}
        <svg
          viewBox="0 0 240 420"
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-[62%] w-[160px] h-[280px] sm:w-[196px] sm:h-[343px] drop-shadow-[0_12px_20px_rgba(10,38,30,0.48)]"
        >
          {/* Left-handle / Right-tip blade */}
          <g className="animate-coiffure-blade-left">
            <path
              fillRule="evenodd"
              d="M 121 16 L 120 194 C 124 204, 124 218, 118 228 C 115 268, 114 310, 116 346 C 118 372, 106 386, 90 385 C 72 384, 65 364, 72 344 C 78 326, 94 282, 106 232 C 104 218, 104 202, 108 192 C 110 132, 114 72, 121 16 Z M 92 345 A 14 14 0 1 0 92 373 A 14 14 0 1 0 92 345 Z"
              fill="#103B30"
            />
            <path
              d="M 121 16 L 120 194 L 113 194 C 114 134, 117 74, 121 16 Z"
              fill="#F6F4ED"
              fillOpacity="0.16"
            />
            <path
              d="M 121 16 L 120 194"
              fill="none"
              stroke="#B99A53"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M 121 16 C 114 72, 110 132, 108 192 C 104 202, 104 218, 106 232 C 94 282, 78 326, 72 344 C 65 364, 72 384, 90 385 C 106 386, 118 372, 116 346"
              fill="none"
              stroke="#B99A53"
              strokeWidth="1.6"
              strokeOpacity="0.9"
            />
            <circle
              cx="92"
              cy="359"
              r="14"
              fill="none"
              stroke="#B99A53"
              strokeWidth="1.7"
              strokeOpacity="0.9"
            />
          </g>

          {/* Right-handle / Left-tip blade (symmetrically mirrored) + barber pinky rest */}
          <g className="animate-coiffure-blade-right">
            <g transform="translate(240, 0) scale(-1, 1)">
              <path
                fillRule="evenodd"
                d="M 121 16 L 120 194 C 124 204, 124 218, 118 228 C 115 268, 114 310, 116 346 C 118 372, 106 386, 90 385 C 72 384, 65 364, 72 344 C 78 326, 94 282, 106 232 C 104 218, 104 202, 108 192 C 110 132, 114 72, 121 16 Z M 92 345 A 14 14 0 1 0 92 373 A 14 14 0 1 0 92 345 Z"
                fill="#184E40"
              />
              <path
                d="M 121 16 L 120 194 L 113 194 C 114 134, 117 74, 121 16 Z"
                fill="#F6F4ED"
                fillOpacity="0.2"
              />
              <path
                d="M 121 16 L 120 194"
                fill="none"
                stroke="#B99A53"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M 121 16 C 114 72, 110 132, 108 192 C 104 202, 104 218, 106 232 C 94 282, 78 326, 72 344 C 65 364, 72 384, 90 385 C 106 386, 118 372, 116 346"
                fill="none"
                stroke="#B99A53"
                strokeWidth="1.6"
                strokeOpacity="0.9"
              />
              <circle
                cx="92"
                cy="359"
                r="14"
                fill="none"
                stroke="#B99A53"
                strokeWidth="1.7"
                strokeOpacity="0.9"
              />
            </g>
            <path
              d="M 164 366 C 176 373, 184 386, 179 396 C 175 397, 169 387, 158 380 Z"
              fill="#103B30"
              stroke="#B99A53"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </g>

          {/* Precision Gold Pivot Screw Medallion */}
          <circle cx="120" cy="210" r="9" fill="#B99A53" stroke="#F6F4ED" strokeWidth="1.3" />
          <circle cx="120" cy="210" r="5.5" fill="none" stroke="#103B30" strokeWidth="0.9" strokeOpacity="0.45" />
          <line x1="115.5" y1="206.5" x2="124.5" y2="213.5" stroke="#103B30" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};
