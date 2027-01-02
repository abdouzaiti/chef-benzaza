import React from 'react';
import { useApp } from '../context/AppContext';

/**
 * Animated stick figure pulling ("يجر") the IntroSplash green wave curtain
 * with a golden tow rope: pulls hard to the center, trips & falls flat quickly,
 * scrambles back up onto its feet, and finishes dragging the curtain off-screen.
 */
export const IntroWavePullerStickFigure: React.FC = () => {
  const halo = {
    stroke: '#0A261E',
    strokeWidth: 7.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const ink = {
    stroke: '#F6F4ED',
    strokeWidth: 3.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -left-[114px] sm:-left-[138px] top-[53%] -translate-y-1/2 z-30"
    >
      <svg
        viewBox="0 0 165 115"
        className="w-[144px] h-[100px] sm:w-[174px] sm:h-[121px] overflow-visible drop-shadow-[0_6px_14px_rgba(10,38,30,0.45)]"
      >
        {/* Golden tow-rope anchored to the scalloped green wave crest at right (x=148) */}
        <g className="animate-sf-rope-pull">
          <path
            d="M 58 55 Q 103 61 148 59"
            fill="none"
            stroke="#0A261E"
            strokeWidth="5.4"
            strokeLinecap="round"
          />
          <path
            d="M 58 55 Q 103 61 148 59"
            fill="none"
            stroke="#B99A53"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          {/* Knot latched onto the wave border */}
          <circle cx="148" cy="59" r="4.2" fill="#B99A53" stroke="#F6F4ED" strokeWidth="1.4" />
        </g>

        {/* Dizzy gold impact stars popping out right when he falls at the center */}
        <g className="animate-sf-fall-stars">
          <path d="M 38 64 L 38 72 M 34 68 L 42 68" stroke="#B99A53" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 55 58 L 55 65 M 51.5 61.5 L 58.5 61.5" stroke="#F6F4ED" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="74" r="2.2" fill="#B99A53" />
        </g>

        {/* Main Stick Figure hauling left -> trips/falls flat at center -> jumps up -> finishes pulling */}
        <g className="animate-sf-pull-cycle">
          {/* Speed/effort lines behind while hauling */}
          <g className="animate-sf-push-effort">
            <line x1="76" y1="34" x2="96" y2="34" stroke="#B99A53" strokeWidth="2" strokeLinecap="round" />
            <line x1="80" y1="45" x2="100" y2="45" stroke="#B99A53" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* Back Leg */}
          <g className="animate-sf-pull-leg-back">
            <path d="M 62 67 L 78 83 L 90 100" {...halo} />
            <path d="M 62 67 L 78 83 L 90 100" {...ink} />
          </g>

          {/* Front Leg */}
          <g className="animate-sf-pull-leg-front">
            <path d="M 62 67 L 45 83 L 49 100" {...halo} />
            <path d="M 62 67 L 45 83 L 49 100" {...ink} />
          </g>

          {/* Torso leaning forward left (pulling the heavy curtain behind him) */}
          <path d="M 62 67 L 47 41" {...halo} />
          <path d="M 62 67 L 47 41" {...ink} />

          {/* Arms reaching back/around to haul the golden rope over shoulder */}
          <path d="M 49 45 L 59 54 L 64 56" {...halo} />
          <path d="M 49 45 L 59 54 L 64 56" {...ink} />
          <path d="M 52 50 L 42 54 L 58 56" {...halo} />
          <path d="M 52 50 L 42 54 L 58 56" {...ink} />

          {/* Head + Chef Toque */}
          <circle cx="43" cy="29" r="8.4" fill="#103B30" stroke="#F6F4ED" strokeWidth="3.2" />
          <path
            d="M 34 24 C 31 14, 39 8, 43 10 C 47 8, 55 14, 52 24 Z"
            fill="#FFFFFF"
            stroke="#0A261E"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <rect x="35" y="21.5" width="16" height="3.5" rx="1" fill="#B99A53" />
        </g>
      </svg>
    </div>
  );
};

interface StickFigureGuideProps {
  /** Retained for layout variations across cards/headers */
  variant?: 'welcome' | 'click-here';
  /** Surface tone where the figure sits */
  surface?: 'dark' | 'light';
  /** Custom final "come on" invitation line (optional) */
  labelFr?: string;
  labelAr?: string;
  /** Direction the character knocks toward ('down' onto button or 'side') */
  pointDirection?: 'down' | 'side';
  /** Optional className for wrapper positioning */
  className?: string;
  /** Compact footprint for buttons/floating widgets */
  compact?: boolean;
}

/**
 * Comedic 3-beat interactive stick-figure guide across the app:
 * 1) Knocks repeatedly on the trigger ("Toc toc…")
 * 2) Scratches head puzzled ("Hmm… rien ne se passe !" / "همم… لا يحدث شيء!")
 * 3) Gestures & tells the user "Come on!" ("Allez, venez !" / "هيّا، تفضّل!")
 */
export const StickFigureGuide: React.FC<StickFigureGuideProps> = ({
  surface = 'light',
  labelFr,
  labelAr,
  pointDirection = 'down',
  className = '',
  compact = false,
}) => {
  const { language, isRtl } = useApp();

  const knockText = language === 'ar' ? 'دق دق…' : 'Toc toc…';
  const hmmText = language === 'ar' ? 'همم… لا يحدث شيء!' : 'Hmm… rien ne se passe !';
  const comeOnText =
    language === 'ar'
      ? labelAr || 'هيّا، تفضّل!'
      : labelFr || 'Allez, venez !';

  const isDark = surface === 'dark';
  const strokeMain = isDark ? '#F6F4ED' : '#103B30';
  const strokeHalo = isDark ? '#0A261E' : '#F6F4ED';
  const headFill = isDark ? '#103B30' : '#FFFFFF';

  const halo = {
    stroke: strokeHalo,
    strokeWidth: 6.2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const ink = {
    stroke: strokeMain,
    strokeWidth: 3.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none inline-flex items-end gap-1.5 ${className}`}
    >
      {/* Animated 3-Beat Stick Character */}
      <svg
        viewBox="0 0 92 94"
        className={`${
          compact
            ? 'w-[50px] h-[52px] sm:w-[56px] sm:h-[58px]'
            : 'w-[60px] h-[62px] sm:w-[68px] sm:h-[70px]'
        } shrink-0 overflow-visible ${isRtl ? '-scale-x-100' : ''}`}
      >
        {/* Ground ledge */}
        <line
          x1="18"
          y1="90"
          x2="70"
          y2="90"
          stroke="#B99A53"
          strokeWidth="2.2"
          strokeLinecap="round"
        />

        <g className="animate-sf-skit-body">
          {/* Legs */}
          <path d="M 42 63 L 33 89 M 42 63 L 51 89" {...halo} />
          <path d="M 42 63 L 33 89 M 42 63 L 51 89" {...ink} />

          {/* Torso */}
          <path d="M 42 63 L 42 40" {...halo} />
          <path d="M 42 63 L 42 40" {...ink} />

          {/* BEAT 1 ARMS: Knocking briskly at the trigger below/beside */}
          <g className="animate-sf-beat-knock">
            <path d="M 42 45 L 28 53 L 35 61" {...halo} />
            <path d="M 42 45 L 28 53 L 35 61" {...ink} />
            <g className="animate-sf-knock-fist">
              {pointDirection === 'down' ? (
                <>
                  <path d="M 42 45 L 58 59 L 61 78" {...halo} />
                  <path d="M 42 45 L 58 59 L 61 78" {...ink} />
                  <circle cx="62" cy="81" r="3.6" fill="#B99A53" />
                  {/* Knock impact lines */}
                  <path
                    d="M 54 86 L 51 89 M 62 87 L 62 90 M 70 85 L 73 88"
                    stroke="#B99A53"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </>
              ) : (
                <>
                  <path d="M 42 45 L 60 44 L 74 44" {...halo} />
                  <path d="M 42 45 L 60 44 L 74 44" {...ink} />
                  <circle cx="77" cy="44" r="3.6" fill="#B99A53" />
                </>
              )}
            </g>
          </g>

          {/* BEAT 2 ARMS: Puzzled "Hmm" (hand scratching head, other hand on hip) */}
          <g className="animate-sf-beat-hmm">
            <path d="M 42 45 L 27 54 L 36 62" {...halo} />
            <path d="M 42 45 L 27 54 L 36 62" {...ink} />
            <path d="M 42 45 L 57 38 L 49 24" {...halo} />
            <path d="M 42 45 L 57 38 L 49 24" {...ink} />
            {/* Gold Question Mark above head */}
            <text
              x="56"
              y="22"
              fill="#B99A53"
              fontSize="14"
              fontWeight="700"
              fontFamily="serif"
            >
              ?
            </text>
          </g>

          {/* BEAT 3 ARMS: Beckoning the user ("Come on!") */}
          <g className="animate-sf-beat-comeon">
            {/* Waving beckoning hand */}
            <g className="animate-sf-wave-arm">
              <path d="M 42 45 L 25 36 L 19 20" {...halo} />
              <path d="M 42 45 L 25 36 L 19 20" {...ink} />
              <path
                d="M 13 18 C 10 22, 10 27, 13 31"
                fill="none"
                stroke="#B99A53"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </g>
            {/* Open inviting hand pointing to the trigger */}
            <g className="animate-sf-point-down">
              <path d="M 42 45 L 58 56 L 63 72" {...halo} />
              <path d="M 42 45 L 58 56 L 63 72" {...ink} />
              <circle cx="64" cy="75" r="3.5" fill="#B99A53" />
              <circle
                cx="64"
                cy="75"
                r="7.5"
                fill="none"
                stroke="#B99A53"
                strokeWidth="1.5"
                className="animate-sf-tap-ring"
              />
            </g>
          </g>

          {/* Head & Gold-Banded Chef Toque */}
          <circle cx="42" cy="30" r="7.5" fill={headFill} stroke={strokeMain} strokeWidth="2.9" />
          <circle cx="44.5" cy="29" r="1.1" fill={strokeMain} />
          <path
            d="M 34 24 C 31 16, 39 11, 42 13 C 45 11, 53 16, 50 24 Z"
            fill="#FFFFFF"
            stroke="#103B30"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <rect x="35" y="22" width="14" height="3.1" rx="0.8" fill="#B99A53" />
        </g>
      </svg>

      {/* Width-locked 3-beat speech plaque synchronized 1:1 with the character */}
      <div
        className={`relative mb-5 sm:mb-6 px-2.5 py-1 border text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.1em] whitespace-nowrap shadow-sm ${
          isDark
            ? 'bg-[#0A261E]/95 text-[#F6F4ED] border-[#B99A53]/70'
            : 'bg-[#FFFFFF] text-[#103B30] border-[#B99A53]'
        }`}
      >
        {/* Invisible spacer prevents the plaque width from jumping between beats */}
        <span aria-hidden="true" className="invisible flex items-center">
          <span className="inline-block w-1.5 h-1.5 mr-1.5 rtl:mr-0 rtl:ml-1.5" />
          <span>{hmmText}</span>
        </span>

        {/* Beat 1: Knocking */}
        <span className="absolute inset-0 px-2.5 py-1 flex items-center animate-sf-line-1">
          <span className="inline-block w-1.5 h-1.5 bg-[#B99A53] mr-1.5 rtl:mr-0 rtl:ml-1.5 shrink-0" />
          <span>{knockText}</span>
        </span>

        {/* Beat 2: Hmm nothing happens */}
        <span className="absolute inset-0 px-2.5 py-1 flex items-center animate-sf-line-2">
          <span className="inline-block w-1.5 h-1.5 bg-[#B99A53] mr-1.5 rtl:mr-0 rtl:ml-1.5 shrink-0" />
          <span>{hmmText}</span>
        </span>

        {/* Beat 3: Come on! */}
        <span className="absolute inset-0 px-2.5 py-1 flex items-center animate-sf-line-3">
          <span className="inline-block w-1.5 h-1.5 bg-[#B99A53] mr-1.5 rtl:mr-0 rtl:ml-1.5 shrink-0" />
          <span>{comeOnText}</span>
        </span>
      </div>
    </div>
  );
};
