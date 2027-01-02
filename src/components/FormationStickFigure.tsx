import React from 'react';
import { CourseCategory } from '../types';

interface FormationStickFigureProps {
  courseId: string;
  category: CourseCategory;
  compact?: boolean;
  inline?: boolean;
  className?: string;
}

type StickFigureVariant =
  | 'gateau-traditionnel'
  | 'patisserie'
  | 'cuisine-restauration'
  | 'cuisine-traditionnelle'
  | 'pizza'
  | 'coiffure-femme'
  | 'coiffure-homme'
  | 'it';

function resolveVariant(courseId: string, category: CourseCategory): StickFigureVariant {
  switch (courseId) {
    case 'course-gateau-traditionnel':
      return 'gateau-traditionnel';
    case 'course-patisserie':
      return 'patisserie';
    case 'course-cuisine-restauration':
      return 'cuisine-restauration';
    case 'course-cuisine-traditionnelle':
      return 'cuisine-traditionnelle';
    case 'course-pizza':
      return 'pizza';
    case 'course-coiffure-femme':
      return 'coiffure-femme';
    case 'course-coiffure-homme':
      return 'coiffure-homme';
    default:
      if (category === 'pastry') return 'patisserie';
      if (category === 'culinary') return 'cuisine-restauration';
      if (category === 'pizza') return 'pizza';
      if (category === 'hairdressing') return 'coiffure-femme';
      if (category === 'barber') return 'coiffure-homme';
      if (category === 'it') return 'it';
      if (courseId.toLowerCase().includes('it') || courseId.toLowerCase().includes('info')) return 'it';
      return 'patisserie';
  }
}

/**
 * Bespoke motion-animated stick figures standing along the top border of each
 * formation portrait, depicting the exact craft of the active specialty.
 */
export const FormationStickFigure: React.FC<FormationStickFigureProps> = ({
  courseId,
  category,
  compact = false,
  inline = false,
  className,
}) => {
  const variant = resolveVariant(courseId, category);

  // Common ink styles: crisp Forest Green strokes with subtle cream halo so every
  // limb stays readable over both #F6F4ED cream and #103B30 green backdrops.
  const haloStyle = {
    stroke: '#F6F4ED',
    strokeWidth: 6.4,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const inkStyle = {
    stroke: '#103B30',
    strokeWidth: 3.1,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const defaultPosClass = inline
    ? 'relative w-full'
    : 'absolute z-30 top-[9px] sm:top-[7px] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-12 rtl:sm:right-auto rtl:sm:left-12';

  const svgSizeClass = inline
    ? 'w-full h-auto max-w-[116px] mx-auto'
    : compact
      ? 'w-[120px] h-[64px] sm:w-[136px] sm:h-[72px]'
      : 'w-[152px] h-[81px] sm:w-[176px] sm:h-[94px]';

  return (
    <div
      key={`stick-figure-${variant}`}
      dir="ltr"
      aria-hidden="true"
      className={`pointer-events-none select-none animate-sf-stage-in ${
        className ? `${inline ? 'relative ' : 'absolute z-30 '}${className}` : defaultPosClass
      }`}
    >
      <svg
        viewBox="0 0 180 96"
        className={`${svgSizeClass} overflow-visible rtl:-scale-x-100 drop-shadow-[0_4px_8px_rgba(10,38,30,0.16)]`}
      >
        {/* Subtle gold ground bar resting flush on the top edge of the portrait frame */}
        <line
          x1="20"
          y1="92"
          x2="164"
          y2="92"
          stroke="#B99A53"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* =================================================================
            1. GÂTEAU TRADITIONNEL — Rolling baklawa dough & glazing sweets
           ================================================================= */}
        {variant === 'gateau-traditionnel' && (
          <g>
            {/* Pastry Workbench */}
            <g>
              <rect x="96" y="72" width="64" height="5" rx="1.5" fill="#103B30" stroke="#B99A53" strokeWidth="1.2" />
              <line x1="103" y1="77" x2="103" y2="92" stroke="#103B30" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="153" y1="77" x2="153" y2="92" stroke="#103B30" strokeWidth="2.5" strokeLinecap="round" />
              {/* Traditional Baklawa dough sheet & diamond cuts */}
              <path d="M 104 71 Q 128 67 152 71 Z" fill="#F6F4ED" stroke="#B99A53" strokeWidth="1.2" />
              <polygon points="145,67 150,64 155,67 150,70" fill="#B99A53" />
            </g>

            {/* Stick Chef Body & Toque */}
            <g className="animate-sf-torso-rock">
              {/* Legs */}
              <path d="M 56 64 L 46 91 M 56 64 L 66 91" {...haloStyle} />
              <path d="M 56 64 L 46 91 M 56 64 L 66 91" {...inkStyle} />
              {/* Torso */}
              <path d="M 56 64 L 61 42" {...haloStyle} />
              <path d="M 56 64 L 61 42" {...inkStyle} />
              {/* Head */}
              <circle cx="63" cy="31" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              {/* Chef Toque */}
              <path
                d="M 55 25 C 52 17, 60 12, 63 14 C 66 12, 74 17, 71 25 Z"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <rect x="56" y="23" width="14" height="3.5" rx="1" fill="#B99A53" />
            </g>

            {/* Rolling Pin & Arms gliding smoothly */}
            <g className="animate-sf-roll-pin">
              <path d="M 61 46 L 86 58 L 118 65" {...haloStyle} />
              <path d="M 61 46 L 86 58 L 118 65" {...inkStyle} />
              {/* Gold Rolling Pin */}
              <rect x="111" y="62.5" width="22" height="5" rx="2.5" fill="#B99A53" stroke="#103B30" strokeWidth="1.3" />
              <line x1="106" y1="65" x2="111" y2="65" stroke="#103B30" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="133" y1="65" x2="138" y2="65" stroke="#103B30" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Glaze sparkles */}
            <g className="animate-sf-sparkle">
              <path d="M 128 50 L 128 56 M 125 53 L 131 53" stroke="#B99A53" strokeWidth="1.7" strokeLinecap="round" />
              <path d="M 146 44 L 146 49 M 143.5 46.5 L 148.5 46.5" stroke="#B99A53" strokeWidth="1.5" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* =================================================================
            2. PÂTISSERIE — Piping cream onto a luxury tiered entremet
           ================================================================= */}
        {variant === 'patisserie' && (
          <g>
            {/* Pedestal Table & Tiered Entremet */}
            <g>
              <rect x="108" y="74" width="46" height="4" rx="1.5" fill="#103B30" stroke="#B99A53" strokeWidth="1.1" />
              <line x1="131" y1="78" x2="131" y2="92" stroke="#103B30" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="121" y1="92" x2="141" y2="92" stroke="#103B30" strokeWidth="2.6" strokeLinecap="round" />
              {/* Cake base & top tier */}
              <rect x="115" y="61" width="32" height="13" rx="2" fill="#FFFFFF" stroke="#103B30" strokeWidth="1.7" />
              <rect x="120" y="51" width="22" height="10" rx="2" fill="#103B30" stroke="#B99A53" strokeWidth="1.4" />
              <path d="M 115 65 Q 123 68 131 65 Q 139 62 147 65" fill="none" stroke="#B99A53" strokeWidth="1.6" />
              <circle cx="131" cy="48.5" r="2.6" fill="#B99A53" />
            </g>

            {/* Stick Pastry Chef */}
            <g>
              <path d="M 60 65 L 51 91 M 60 65 L 70 91" {...haloStyle} />
              <path d="M 60 65 L 51 91 M 60 65 L 70 91" {...inkStyle} />
              <path d="M 60 65 L 62 41" {...haloStyle} />
              <path d="M 60 65 L 62 41" {...inkStyle} />
              {/* Left arm holding whisk */}
              <path d="M 61 46 L 44 54 L 38 45" {...haloStyle} />
              <path d="M 61 46 L 44 54 L 38 45" {...inkStyle} />
              <g className="animate-sf-whisk-bob">
                <line x1="38" y1="45" x2="34" y2="33" stroke="#B99A53" strokeWidth="2" strokeLinecap="round" />
                <ellipse cx="33" cy="29" rx="3.2" ry="5" transform="rotate(-14 33 29)" fill="none" stroke="#B99A53" strokeWidth="1.4" />
              </g>

              {/* Head & Tall Toque */}
              <circle cx="63" cy="30" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              <path
                d="M 55 24 C 51 14, 60 9, 63 11 C 66 9, 75 14, 71 24 Z"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="1.8"
              />
              <rect x="56" y="22" width="14" height="3.2" rx="1" fill="#B99A53" />
            </g>

            {/* Piping arm tracing cream swirl */}
            <g className="animate-sf-pipe-swirl">
              <path d="M 62 45 L 84 44 L 104 42" {...haloStyle} />
              <path d="M 62 45 L 84 44 L 104 42" {...inkStyle} />
              {/* Pastry Piping Bag */}
              <polygon points="98,35 107,33 118,45" fill="#B99A53" stroke="#103B30" strokeWidth="1.3" strokeLinejoin="round" />
            </g>

            {/* Sweet stars */}
            <g className="animate-sf-sparkle">
              <path d="M 131 35 L 131 41 M 128 38 L 134 38" stroke="#B99A53" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="147" cy="40" r="1.7" fill="#B99A53" />
            </g>
          </g>
        )}

        {/* =================================================================
            3. CUISINE DE RESTAURATION — Chef tossing flaming skillet
           ================================================================= */}
        {variant === 'cuisine-restauration' && (
          <g>
            {/* Stove Burner Base & Flickering Flame */}
            <g>
              <rect x="116" y="84" width="38" height="7" rx="1.5" fill="#103B30" stroke="#B99A53" strokeWidth="1.2" />
              <g className="animate-sf-flame">
                <path d="M 124 83 Q 127 74 130 83 Q 134 72 138 83 Q 142 75 145 83" fill="#B99A53" />
              </g>
            </g>

            {/* Stick Chef */}
            <g>
              <path d="M 56 64 L 46 91 M 56 64 L 66 91" {...haloStyle} />
              <path d="M 56 64 L 46 91 M 56 64 L 66 91" {...inkStyle} />
              <path d="M 56 64 L 59 41" {...haloStyle} />
              <path d="M 56 64 L 59 41" {...inkStyle} />
              {/* Back hand on hip */}
              <path d="M 58 46 L 45 55 L 55 61" {...haloStyle} />
              <path d="M 58 46 L 45 55 L 55 61" {...inkStyle} />
              {/* Head & Tall Chef Hat */}
              <circle cx="60" cy="30" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              <path
                d="M 52 24 C 49 14, 57 9, 60 11 C 63 9, 71 14, 68 24 Z"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="1.8"
              />
              <rect x="53" y="22" width="14" height="3.2" rx="1" fill="#B99A53" />
            </g>

            {/* Flicking Skillet Arm + Pan */}
            <g className="animate-sf-pan-flick">
              <path d="M 59 45 L 82 58 L 99 63" {...haloStyle} />
              <path d="M 59 45 L 82 58 L 99 63" {...inkStyle} />
              {/* Skillet handle & dark-green pan */}
              <line x1="98" y1="63" x2="117" y2="66" stroke="#B99A53" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 116 64 L 152 64 L 146 72 L 120 72 Z" fill="#103B30" stroke="#B99A53" strokeWidth="1.4" strokeLinejoin="round" />
            </g>

            {/* Sauteed ingredients flipping cleanly above the pan */}
            <g className="animate-sf-saute-toss">
              <circle cx="131" cy="54" r="3" fill="#B99A53" stroke="#103B30" strokeWidth="1" />
              <ellipse cx="139" cy="51" rx="3.4" ry="2.1" transform="rotate(-25 139 51)" fill="#184E40" stroke="#B99A53" strokeWidth="1" />
              <circle cx="126" cy="48" r="2.2" fill="#F6F4ED" stroke="#103B30" strokeWidth="1" />
            </g>
          </g>
        )}

        {/* =================================================================
            4. CUISINE TRADITIONNELLE — Stirring steaming Algerian Tajine pot
           ================================================================= */}
        {variant === 'cuisine-traditionnelle' && (
          <g>
            {/* Traditional Clay & Gold Tajine Pot */}
            <g>
              {/* Brazier & Base Dish */}
              <rect x="118" y="83" width="32" height="8" rx="1.5" fill="#103B30" stroke="#B99A53" strokeWidth="1.2" />
              <path d="M 111 76 L 157 76 L 151 83 L 117 83 Z" fill="#B99A53" stroke="#103B30" strokeWidth="1.4" strokeLinejoin="round" />
              {/* Conical Tajine Lid gently bobbing */}
              <g className="animate-sf-lid-bob">
                <path
                  d="M 114 75 L 130 50 C 132 47, 136 47, 138 50 L 154 75 Z"
                  fill="#103B30"
                  stroke="#B99A53"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle cx="134" cy="47" r="2.5" fill="#B99A53" />
              </g>
            </g>

            {/* Fragrant Steam Spirals */}
            <g className="animate-sf-steam-rise">
              <path d="M 122 52 C 118 45, 125 39, 121 31" fill="none" stroke="#B99A53" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M 145 50 C 149 43, 142 36, 146 28" fill="none" stroke="#184E40" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
            </g>

            {/* Stick Chef */}
            <g>
              <path d="M 56 64 L 47 91 M 56 64 L 66 91" {...haloStyle} />
              <path d="M 56 64 L 47 91 M 56 64 L 66 91" {...inkStyle} />
              <path d="M 56 64 L 59 41" {...haloStyle} />
              <path d="M 56 64 L 59 41" {...inkStyle} />
              <circle cx="60" cy="30" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              <path
                d="M 52 24 C 50 16, 57 12, 60 14 C 63 12, 70 16, 68 24 Z"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="1.8"
              />
              <rect x="53" y="22" width="14" height="3.2" rx="1" fill="#B99A53" />
            </g>

            {/* Stirring Arm & Wooden Ladle */}
            <g className="animate-sf-stir">
              <path d="M 59 46 L 82 56 L 100 62" {...haloStyle} />
              <path d="M 59 46 L 82 56 L 100 62" {...inkStyle} />
              <line x1="97" y1="60" x2="117" y2="73" stroke="#B99A53" strokeWidth="2.6" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* =================================================================
            5. PIZZAIOLO — Spinning & tossing pizza dough in mid-air
           ================================================================= */}
        {variant === 'pizza' && (
          <g>
            {/* Stick Pizzaiolo with bouncy knees */}
            <g className="animate-sf-knee-bounce">
              <path d="M 76 66 L 63 79 L 66 91 M 76 66 L 89 79 L 86 91" {...haloStyle} />
              <path d="M 76 66 L 63 79 L 66 91 M 76 66 L 89 79 L 86 91" {...inkStyle} />
              <path d="M 76 66 L 76 42" {...haloStyle} />
              <path d="M 76 66 L 76 42" {...inkStyle} />
              {/* Left arm holding wooden peel */}
              <path d="M 76 47 L 54 57 L 42 53" {...haloStyle} />
              <path d="M 76 47 L 54 57 L 42 53" {...inkStyle} />
              <line x1="42" y1="53" x2="28" y2="49" stroke="#B99A53" strokeWidth="2.2" strokeLinecap="round" />
              <ellipse cx="24" cy="48" rx="6" ry="3.2" transform="rotate(-16 24 48)" fill="#B99A53" stroke="#103B30" strokeWidth="1.2" />

              {/* Head & Pizzaiolo Cap */}
              <circle cx="76" cy="31" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              <path d="M 68 25 C 69 17, 83 17, 84 25 Z" fill="#103B30" stroke="#B99A53" strokeWidth="1.3" />
              <line x1="76" y1="25" x2="88" y2="25" stroke="#103B30" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Right Tossing Arm */}
            <g className="animate-sf-toss-arm">
              <path d="M 76 47 L 95 45 L 106 31" {...haloStyle} />
              <path d="M 76 47 L 95 45 L 106 31" {...inkStyle} />
            </g>

            {/* Spinning & Tossing Pizza Dough Disc */}
            <g className="animate-sf-dough-toss">
              <ellipse cx="110" cy="18" rx="19" ry="5.5" fill="#103B30" stroke="#B99A53" strokeWidth="2" />
              <ellipse cx="110" cy="18" rx="13" ry="3.2" fill="#184E40" />
              <circle cx="103" cy="17.5" r="1.4" fill="#F6F4ED" />
              <circle cx="115" cy="18.5" r="1.4" fill="#B99A53" />
            </g>

            {/* Tiny flour/dokhan motion arc */}
            <path
              d="M 132 16 Q 138 22 132 29"
              fill="none"
              stroke="#B99A53"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </g>
        )}

        {/* =================================================================
            6. COIFFURE FEMME — Blow-drying & brushing flowing waves
           ================================================================= */}
        {variant === 'coiffure-femme' && (
          <g>
            {/* Salon Styling Stand & Client Head Silhouette */}
            <g>
              <line x1="130" y1="62" x2="130" y2="92" stroke="#103B30" strokeWidth="3" strokeLinecap="round" />
              <line x1="120" y1="92" x2="140" y2="92" stroke="#103B30" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="130" cy="52" r="8" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.5" />
              {/* Flowing wavy hair animated by dryer breeze */}
              <g className="animate-sf-hair-wave">
                <path
                  d="M 125 45 C 136 41, 146 49, 143 60 C 141 68, 149 71, 152 65"
                  fill="none"
                  stroke="#103B30"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M 131 44 C 143 43, 152 51, 149 62 C 148 67, 155 68, 158 63"
                  fill="none"
                  stroke="#B99A53"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </g>
            </g>

            {/* Stick Stylist (with chic bun) */}
            <g>
              <path d="M 58 64 L 49 91 M 58 64 L 68 91" {...haloStyle} />
              <path d="M 58 64 L 49 91 M 58 64 L 68 91" {...inkStyle} />
              <path d="M 58 64 L 60 41" {...haloStyle} />
              <path d="M 58 64 L 60 41" {...inkStyle} />
              {/* Head + Chic Stylist Bun */}
              <circle cx="52" cy="25" r="3.6" fill="#103B30" stroke="#B99A53" strokeWidth="1.2" />
              <circle cx="60" cy="30" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
            </g>

            {/* Gold Hairdryer Arm + Breeze */}
            <g className="animate-sf-dryer-sweep">
              <path d="M 60 46 L 80 42 L 93 43" {...haloStyle} />
              <path d="M 60 46 L 80 42 L 93 43" {...inkStyle} />
              {/* Hairdryer L-shape */}
              <path d="M 92 43 L 94 50" stroke="#103B30" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M 90 38 L 104 40 L 104 44 L 90 45 Z" fill="#B99A53" stroke="#103B30" strokeWidth="1.3" strokeLinejoin="round" />
              {/* Breeze lines */}
              <line x1="108" y1="40" x2="117" y2="41" stroke="#B99A53" strokeWidth="1.4" strokeDasharray="2.5 2.5" strokeLinecap="round" />
              <line x1="108" y1="45" x2="118" y2="47" stroke="#B99A53" strokeWidth="1.4" strokeDasharray="2.5 2.5" strokeLinecap="round" />
            </g>

            {/* Round Styling Brush Arm */}
            <g className="animate-sf-brush-sweep">
              <path d="M 60 48 L 84 62 L 108 60" {...haloStyle} />
              <path d="M 60 48 L 84 62 L 108 60" {...inkStyle} />
              <line x1="108" y1="60" x2="122" y2="57" stroke="#B99A53" strokeWidth="3.2" strokeLinecap="round" />
            </g>

            {/* Glamour Sparkles */}
            <g className="animate-sf-sparkle">
              <path d="M 148 34 L 148 40 M 145 37 L 151 37" stroke="#B99A53" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="159" cy="46" r="1.6" fill="#B99A53" />
            </g>
          </g>
        )}

        {/* =================================================================
            7. COIFFURE HOMME — Barber clippering a crisp skin fade
           ================================================================= */}
        {variant === 'coiffure-homme' && (
          <g>
            {/* Barbershop Chair & Seated Client Silhouette */}
            <g>
              <line x1="130" y1="64" x2="130" y2="92" stroke="#103B30" strokeWidth="3.2" strokeLinecap="round" />
              <line x1="119" y1="92" x2="141" y2="92" stroke="#B99A53" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M 118 65 L 140 65 L 140 82" fill="none" stroke="#103B30" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
              {/* Client head + fresh fade cap */}
              <circle cx="129" cy="49" r="8" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.6" />
              <path d="M 122 44 C 125 39, 134 39, 137 45" fill="none" stroke="#103B30" strokeWidth="3.4" strokeLinecap="round" />
              <path d="M 121 49 L 122 54 L 129 57" fill="none" stroke="#103B30" strokeWidth="1.8" strokeLinecap="round" />
            </g>

            {/* Stick Master Barber */}
            <g>
              <path d="M 58 64 L 48 91 M 58 64 L 68 91" {...haloStyle} />
              <path d="M 58 64 L 48 91 M 58 64 L 68 91" {...inkStyle} />
              <path d="M 58 64 L 61 41" {...haloStyle} />
              <path d="M 58 64 L 61 41" {...inkStyle} />
              <circle cx="62" cy="30" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              <path d="M 55 24 C 58 20, 66 20, 69 24" fill="none" stroke="#103B30" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* Barber Comb Hand */}
            <g className="animate-sf-comb-lift">
              <path d="M 61 47 L 84 44 L 104 42" {...haloStyle} />
              <path d="M 61 47 L 84 44 L 104 42" {...inkStyle} />
              <line x1="104" y1="42" x2="115" y2="40" stroke="#B99A53" strokeWidth="2.2" strokeLinecap="round" />
            </g>

            {/* Sweeping Gold Clipper Hand */}
            <g className="animate-sf-clipper-pass">
              <path d="M 61 47 L 84 57 L 104 54" {...haloStyle} />
              <path d="M 61 47 L 84 57 L 104 54" {...inkStyle} />
              {/* Gold Clipper Body & Blade */}
              <rect x="103" y="49" width="12" height="5.5" rx="2" transform="rotate(-22 109 52)" fill="#B99A53" stroke="#103B30" strokeWidth="1.2" />
              <line x1="114" y1="48" x2="117" y2="45" stroke="#103B30" strokeWidth="2.4" strokeLinecap="round" />
            </g>

            {/* Crisp fade trim flecks */}
            <g className="animate-sf-sparkle">
              <path d="M 142 35 L 142 41 M 139 38 L 145 38" stroke="#B99A53" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="117" cy="37" r="1.4" fill="#103B30" />
              <circle cx="122" cy="33" r="1.2" fill="#B99A53" />
            </g>
          </g>
        )}

        {/* =================================================================
            8. INFORMATIQUE / IT — Developer typing code on a sleek laptop
           ================================================================= */}
        {variant === 'it' && (
          <g>
            {/* Desk Workstation & Laptop */}
            <g>
              <rect x="92" y="72" width="66" height="5" rx="1.5" fill="#103B30" stroke="#B99A53" strokeWidth="1.2" />
              <line x1="99" y1="77" x2="99" y2="92" stroke="#103B30" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="151" y1="77" x2="151" y2="92" stroke="#103B30" strokeWidth="2.5" strokeLinecap="round" />
              {/* Laptop base (keyboard) */}
              <rect x="103" y="68" width="26" height="4" rx="1" fill="#103B30" stroke="#B99A53" strokeWidth="1.1" />
              {/* Monitor / Laptop screen angled cleanly */}
              <path
                d="M 129 69 L 138 44 L 154 44 L 146 69 Z"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* Code lines pulsing on screen */}
              <g className="animate-sf-code-pulse">
                <line x1="139.5" y1="50" x2="148" y2="50" stroke="#B99A53" strokeWidth="1.7" strokeLinecap="round" />
                <line x1="137.5" y1="55" x2="146" y2="55" stroke="#103B30" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="136" y1="60" x2="143" y2="60" stroke="#B99A53" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="134.5" y1="64.5" x2="139" y2="64.5" stroke="#103B30" strokeWidth="1.6" strokeLinecap="round" />
              </g>
              {/* Coffee mug */}
              <rect x="152" y="65" width="5" height="7" rx="1" fill="#B99A53" stroke="#103B30" strokeWidth="1" />
            </g>

            {/* Chair silhouette behind stick developer */}
            <g>
              <line x1="42" y1="64" x2="42" y2="92" stroke="#103B30" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="36" y1="92" x2="54" y2="92" stroke="#B99A53" strokeWidth="2" strokeLinecap="round" />
              <path d="M 42 64 L 62 64" stroke="#103B30" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M 42 46 L 42 64" stroke="#103B30" strokeWidth="2.6" strokeLinecap="round" />
            </g>

            {/* Stick IT Specialist / Developer */}
            <g className="animate-sf-torso-rock">
              {/* Seated Legs */}
              <path d="M 59 64 L 74 66 L 75 91" {...haloStyle} />
              <path d="M 59 64 L 74 66 L 75 91" {...inkStyle} />
              <path d="M 59 64 L 68 72 L 66 91" {...haloStyle} />
              <path d="M 59 64 L 68 72 L 66 91" {...inkStyle} />
              {/* Torso leaning gently toward laptop */}
              <path d="M 59 64 L 64 41" {...haloStyle} />
              <path d="M 59 64 L 64 41" {...inkStyle} />
              {/* Head */}
              <circle cx="67" cy="30" r="7.5" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />
              {/* Sleek gold headset band & earcup */}
              <path d="M 60 28 C 60 20, 74 20, 74 28" fill="none" stroke="#B99A53" strokeWidth="2" strokeLinecap="round" />
              <circle cx="60" cy="30" r="2.2" fill="#103B30" stroke="#B99A53" strokeWidth="1" />
              {/* Tiny smart glasses bar */}
              <line x1="68" y1="29.5" x2="74.5" y2="29.5" stroke="#103B30" strokeWidth="1.6" strokeLinecap="round" />
            </g>

            {/* Typing Arms bobbing rhythmically */}
            <g className="animate-sf-type-left">
              <path d="M 63 46 L 83 57 L 106 67" {...haloStyle} />
              <path d="M 63 46 L 83 57 L 106 67" {...inkStyle} />
            </g>
            <g className="animate-sf-type-right">
              <path d="M 64 48 L 86 60 L 114 67" {...haloStyle} />
              <path d="M 64 48 L 86 60 L 114 67" {...inkStyle} />
            </g>

            {/* Floating gold code symbols */}
            <g className="animate-sf-sparkle">
              <path
                d="M 118 28 L 113 33 L 118 38"
                fill="none"
                stroke="#B99A53"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 127 28 L 132 33 L 127 38"
                fill="none"
                stroke="#103B30"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line x1="124" y1="27" x2="121" y2="39" stroke="#B99A53" strokeWidth="1.7" strokeLinecap="round" />
              <circle cx="147" cy="31" r="1.6" fill="#B99A53" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
