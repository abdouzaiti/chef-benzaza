import React from 'react';

interface PizzaSpinSweepProps {
  /** Solid Forest Green page cover for initial card reveals with no previous portrait */
  solidTrail?: boolean;
}

/**
 * Forest Green diagonal page-turn reveal synced with a spinning Forest Green & Gold
 * pizza rolling down the diagonal axis ("fl mihwar") from top-right to bottom-left,
 * trailing rising aromatic smoke ("dokhan") wisps.
 */
export const PizzaSpinSweep: React.FC<PizzaSpinSweepProps> = ({
  solidTrail = false,
}) => {
  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className="wave-transition-layer pointer-events-none absolute inset-0 overflow-hidden z-30"
    >
      {/* Solid Forest Green page sheet on initial reveals (peels top-right -> bottom-left; mirrored in RTL) */}
      {solidTrail && (
        <div className="absolute inset-0 z-[1] bg-gradient-to-br from-[#103B30] via-[#0E3329] to-[#0A261E] animate-pizza-wipe-out">
          <div className="absolute inset-0 bg-gradient-to-bl from-[#B99A53]/15 via-transparent to-transparent" />
        </div>
      )}

      {/* Forest Green curled page-turn flap peeling along the diagonal axis */}
      <div className="absolute inset-0 z-[2] drop-shadow-[-12px_14px_18px_rgba(10,38,30,0.62)] rtl:drop-shadow-[12px_14px_18px_rgba(10,38,30,0.62)]">
        <div className="w-full h-full animate-pizza-green-curl" />
      </div>

      {/* Drifting Wood-Fired "Dokhan" Smoke Clouds along the diagonal trail */}
      <div className="absolute inset-0 z-[3] overflow-hidden rtl:-scale-x-100">
        <div className="absolute -top-2 right-0 w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-[#F6F4ED]/55 blur-2xl animate-dokhan-cloud-1" />
        <div className="absolute top-[22%] right-[20%] w-48 h-48 sm:w-64 sm:h-60 rounded-full bg-[#EDE8DA]/50 blur-2xl animate-dokhan-cloud-2" />
        <div className="absolute top-[44%] left-[26%] w-48 h-44 sm:w-60 sm:h-56 rounded-full bg-[#184E40]/30 blur-2xl animate-dokhan-cloud-3" />
        <div className="absolute bottom-2 left-0 w-44 h-44 sm:w-56 sm:h-52 rounded-full bg-[#F6F4ED]/45 blur-2xl animate-dokhan-cloud-4" />
      </div>

      {/* Diagonal carrier moving center-to-center from top-right (100%,0%) to bottom-left (0%,100%) (mirrored in RTL) */}
      <div className="absolute inset-0 z-[4] rtl:-scale-x-100">
        <div className="absolute inset-0 animate-pizza-fly-across">
        <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[112px] h-[112px] sm:w-[144px] sm:h-[144px]">
          {/* Trailing dokhan wisps streaming behind the green pizza toward upper-right */}
          <svg
            viewBox="0 0 220 180"
            aria-hidden="true"
            className="pointer-events-none absolute -top-14 left-[28%] w-[150px] sm:w-[195px] h-[130px] sm:h-[165px] -rotate-45 opacity-90 animate-dokhan-trail-wisp"
          >
            <defs>
              <filter id="greenPizzaDokhanBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5.5" />
              </filter>
            </defs>
            <g filter="url(#greenPizzaDokhanBlur)">
              <path
                d="M 10 120 C 42 104, 62 72, 96 78 C 128 84, 146 46, 184 52 C 202 54, 212 36, 218 22"
                fill="none"
                stroke="#F6F4ED"
                strokeWidth="22"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
              <path
                d="M 28 144 C 58 128, 82 102, 118 106 C 150 110, 170 78, 204 82"
                fill="none"
                stroke="#EDE8DA"
                strokeWidth="16"
                strokeLinecap="round"
                strokeOpacity="0.48"
              />
              <circle cx="56" cy="96" r="19" fill="#F6F4ED" fillOpacity="0.45" />
              <circle cx="114" cy="72" r="22" fill="#F6F4ED" fillOpacity="0.34" />
              <circle cx="166" cy="54" r="18" fill="#B99A53" fillOpacity="0.22" />
            </g>
          </svg>

          {/* Spinning Forest Green & Gold Signature Pizza SVG */}
          <svg
            viewBox="0 0 200 200"
            aria-hidden="true"
            className="w-full h-full animate-pizza-wheel-spin drop-shadow-[0_14px_24px_rgba(10,38,30,0.6)]"
          >
            {/* Deep Forest Green artisan crust rim */}
            <circle cx="100" cy="100" r="94" fill="#0A261E" stroke="#B99A53" strokeWidth="3.5" />
            {/* Emerald inner crust bevel */}
            <circle cx="100" cy="100" r="85" fill="#103B30" />

            {/* Golden-charred artisan rim highlights */}
            <ellipse cx="38" cy="48" rx="9" ry="4.5" transform="rotate(-38 38 48)" fill="#B99A53" fillOpacity="0.52" />
            <ellipse cx="144" cy="34" rx="11" ry="4" transform="rotate(28 144 34)" fill="#B99A53" fillOpacity="0.5" />
            <ellipse cx="172" cy="126" rx="10" ry="4.5" transform="rotate(-62 172 126)" fill="#B99A53" fillOpacity="0.52" />
            <ellipse cx="76" cy="180" rx="12" ry="4" transform="rotate(14 76 180)" fill="#B99A53" fillOpacity="0.48" />
            <ellipse cx="22" cy="116" rx="8" ry="4" transform="rotate(78 22 116)" fill="#B99A53" fillOpacity="0.45" />

            {/* Rich Emerald Pesto / Herb Base */}
            <circle cx="100" cy="100" r="73" fill="#184E40" />
            <circle cx="100" cy="100" r="69" fill="#1E604E" fillOpacity="0.82" />

            {/* Warm Ivory & Gold Mozzarella/Artisan Toppings */}
            <ellipse cx="74" cy="68" rx="18" ry="13" transform="rotate(-18 74 68)" fill="#F6F4ED" fillOpacity="0.92" />
            <ellipse cx="128" cy="66" rx="17" ry="12" transform="rotate(22 128 66)" fill="#EDE6CF" fillOpacity="0.92" />
            <ellipse cx="136" cy="122" rx="18" ry="12.5" transform="rotate(-24 136 122)" fill="#F6F4ED" fillOpacity="0.9" />
            <ellipse cx="68" cy="126" rx="17" ry="13" transform="rotate(16 68 126)" fill="#EDE6CF" fillOpacity="0.92" />
            <ellipse cx="102" cy="100" rx="15" ry="11.5" transform="rotate(-8 102 100)" fill="#F6F4ED" fillOpacity="0.92" />
            <ellipse cx="100" cy="146" rx="15" ry="9" fill="#EDE6CF" fillOpacity="0.88" />
            <ellipse cx="100" cy="52" rx="14" ry="8.5" fill="#F6F4ED" fillOpacity="0.88" />

            {/* Gold herb & olive medallions */}
            <circle cx="88" cy="86" r="5" fill="#B99A53" />
            <circle cx="118" cy="96" r="4.5" fill="#B99A53" />
            <circle cx="92" cy="124" r="5" fill="#B99A53" />
            <circle cx="124" cy="134" r="4" fill="#B99A53" />
            <circle cx="72" cy="98" r="4" fill="#B99A53" />

            {/* Crisp Deep-Green Herb Leaves */}
            <path d="M 76 74 C 68 62, 78 52, 88 60 C 92 64, 86 76, 76 74 Z" fill="#0A261E" stroke="#B99A53" strokeWidth="1" strokeOpacity="0.65" />
            <path d="M 126 74 C 138 66, 144 76, 134 86 C 128 90, 120 82, 126 74 Z" fill="#0A261E" stroke="#B99A53" strokeWidth="1" strokeOpacity="0.65" />
            <path d="M 122 124 C 134 128, 134 140, 122 142 C 114 142, 114 130, 122 124 Z" fill="#0A261E" stroke="#B99A53" strokeWidth="1" strokeOpacity="0.65" />
            <path d="M 64 114 C 52 118, 52 130, 64 132 C 72 132, 72 120, 64 114 Z" fill="#0A261E" stroke="#B99A53" strokeWidth="1" strokeOpacity="0.65" />
            <path d="M 100 94 C 95 84, 106 80, 110 88 C 112 94, 104 98, 100 94 Z" fill="#0A261E" />

            {/* 8 Golden Slice Seams so spinning along the diagonal axis is super crisp */}
            <g stroke="#B99A53" strokeOpacity="0.65" strokeWidth="1.6">
              <line x1="100" y1="8" x2="100" y2="192" />
              <line x1="8" y1="100" x2="192" y2="100" />
              <line x1="35" y1="35" x2="165" y2="165" />
              <line x1="165" y1="35" x2="35" y2="165" />
            </g>
          </svg>
        </div>
        </div>
      </div>
    </div>
  );
};
