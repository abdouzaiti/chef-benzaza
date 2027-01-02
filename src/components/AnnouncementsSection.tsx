import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, ChevronLeft, ChevronRight, Megaphone } from 'lucide-react';

/**
 * Single hunched old-man stick figure (محني) styled in Forest Green (#103B30)
 * and Antique Gold (#B99A53) for crisp legibility on the pure white canvas.
 * Walks slowly with his walking cane (عكازة), stops in front of the trigger
 * button, says "Cliquez ici !" / "اضغط هنا!", and taps the button edge.
 */
const OldManCaneStick: React.FC<{
  language: 'fr' | 'ar';
}> = ({ language }) => {
  const isAr = language === 'ar';
  const speechText = isAr ? 'اضغط هنا!' : 'Cliquez ici !';

  const halo = {
    stroke: '#FFFFFF',
    strokeWidth: 5.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const greenInk = {
    stroke: '#103B30',
    strokeWidth: 2.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  return (
    <div
      aria-hidden="true"
      className="relative pointer-events-none select-none shrink-0 w-[132px] h-[112px] sm:w-[148px] sm:h-[118px] flex items-end justify-end rtl:justify-start"
    >
      {/* Subtle gold ground track on the white canvas */}
      <div className="absolute bottom-[7px] left-1 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B99A53]/45 to-[#B99A53]/85 rtl:bg-gradient-to-l" />

      {/* Moving wrapper: shuffles forward -> stops right at trigger edge */}
      <div className="animate-sf-old-walk relative w-[88px] h-[106px] flex items-end justify-center">
        {/* Crisp speech bubble */}
        <div
          className={`animate-sf-old-bubble absolute -top-2 z-20 whitespace-nowrap px-3 py-1 rounded-full bg-[#FFFFFF] text-[#103B30] border border-[#103B30]/35 shadow-[0_6px_16px_rgba(16,59,48,0.12)] text-[11px] font-bold tracking-wide ${
            isAr ? 'left-0' : 'right-0'
          }`}
        >
          {speechText}
          <span
            className={`absolute -bottom-[5px] w-2.5 h-2.5 bg-[#FFFFFF] border-b border-r border-[#103B30]/35 rotate-45 ${
              isAr ? 'left-5' : 'right-5'
            }`}
          />
        </div>

        {/* Hunched Old Man SVG with walking cane (عكازة) */}
        <svg
          viewBox="0 0 100 96"
          className={`w-[88px] h-[88px] overflow-visible ${
            isAr ? '-scale-x-100' : ''
          }`}
        >
          <g className="animate-sf-old-bob">
            {/* Back leg */}
            <g className="animate-sf-old-leg-back">
              <path d="M 35 61 L 28 74 L 25 89" {...halo} />
              <path d="M 35 61 L 28 74 L 25 89" {...greenInk} />
              <path d="M 25 89 L 31 89" {...greenInk} />
            </g>

            {/* Front leg */}
            <g className="animate-sf-old-leg-front">
              <path d="M 35 61 L 40 74 L 38 89" {...halo} />
              <path d="M 35 61 L 40 74 L 38 89" {...greenInk} />
              <path d="M 38 89 L 45 89" {...greenInk} />
            </g>

            {/* Back arm resting behind bent back */}
            <path d="M 39 46 L 26 51 L 27 57" {...halo} />
            <path d="M 39 46 L 26 51 L 27 57" {...greenInk} />

            {/* Hunched / stooped curved spine (محني) */}
            <path d="M 35 61 Q 36 42 54 34" {...halo} />
            <path d="M 35 61 Q 36 42 54 34" {...greenInk} />

            {/* Gentle head tilted forward */}
            <g className="animate-sf-old-head">
              {/* Hair tuft on back of head */}
              <path
                d="M 52 24 C 48 25 46 30 49 34"
                fill="none"
                stroke="#B99A53"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Head */}
              <circle
                cx="59"
                cy="29"
                r="8.2"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="2.4"
              />
              {/* Eyebrow */}
              <path
                d="M 59 25 L 64.5 25.5"
                stroke="#8E7132"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Round spectacles */}
              <circle
                cx="62.2"
                cy="28.3"
                r="2.4"
                fill="none"
                stroke="#103B30"
                strokeWidth="1.25"
              />
              <line
                x1="59.8"
                y1="28.2"
                x2="56.2"
                y2="27.8"
                stroke="#103B30"
                strokeWidth="1.15"
              />
              <circle cx="62.5" cy="28.3" r="0.85" fill="#103B30" />
              {/* Mustache & short elder beard */}
              <path
                d="M 59.5 32.8 Q 62.5 31.2 66.2 33.1"
                fill="none"
                stroke="#8E7132"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 59.8 34.4 Q 63 38.2 65.5 34.2"
                fill="#FFFFFF"
                stroke="#8E7132"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              {/* Classic subtle gold cap */}
              <path
                d="M 52 23.5 Q 58 18.2 65 22.8"
                fill="#B99A53"
                stroke="#103B30"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>

            {/* Front arm + walking cane (عكازة) */}
            <g className="animate-sf-old-cane-arm">
              <path d="M 48 40 L 60 49 L 69 49" {...halo} />
              <path d="M 48 40 L 60 49 L 69 49" {...greenInk} />

              <g className="animate-sf-old-cane">
                <path
                  d="M 65.5 49 C 65.5 44.5 72.5 44.5 72.5 49 L 75 89"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 65.5 49 C 65.5 44.5 72.5 44.5 72.5 49 L 75 89"
                  fill="none"
                  stroke="#B99A53"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx="75" cy="89" r="1.9" fill="#103B30" />
              </g>

              <circle
                cx="69"
                cy="49"
                r="2.6"
                fill="#FFFFFF"
                stroke="#103B30"
                strokeWidth="1.4"
              />
            </g>
          </g>

          {/* Expanding gold tap ripple right where the عكازة hits the trigger */}
          <g className="animate-sf-old-tap-ring">
            <circle
              cx="94"
              cy="56"
              r="5.5"
              fill="none"
              stroke="#B99A53"
              strokeWidth="2"
            />
            <path
              d="M 94 46 L 97 42 M 99 52 L 103 50 M 98 61 L 102 64"
              stroke="#103B30"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};

// Wide billowing horizontal cloud silhouette for desktop (lg+)
const WIDE_CLOUD_PATH =
  'M 155,492 C 74,492 24,432 34,352 C 8,284 36,200 108,176 C 122,94 214,38 320,62 C 384,12 496,12 562,62 C 638,16 760,20 822,74 C 912,48 1018,86 1048,168 C 1138,178 1190,256 1166,336 C 1188,412 1134,490 1042,492 C 986,536 882,538 824,500 C 756,542 642,542 574,502 C 504,544 390,542 326,502 C 266,540 194,536 155,492 Z';

// Balanced billowing cloud silhouette for tablets (sm -> lg)
const TABLET_CLOUD_PATH =
  'M 118,735 C 52,732 16,668 28,596 C 6,522 14,442 34,376 C 12,302 22,216 58,158 C 72,82 148,30 232,48 C 296,12 396,12 458,48 C 542,16 648,44 684,126 C 744,158 762,244 736,320 C 758,392 752,474 726,542 C 746,618 712,718 626,734 C 570,774 476,776 420,740 C 360,778 264,778 206,740 C 170,762 138,756 118,735 Z';

// Tall billowing vertical cloud silhouette for mobile phones (< sm)
const MOBILE_CLOUD_PATH =
  'M 82,704 C 34,700 10,644 20,578 C 4,514 8,442 22,380 C 6,312 12,238 30,178 C 28,104 82,42 152,50 C 194,14 266,14 304,54 C 364,44 410,104 398,176 C 414,238 416,312 400,380 C 416,446 414,522 396,586 C 412,648 378,704 328,706 C 286,744 226,746 196,712 C 160,746 112,742 82,704 Z';

export const AnnouncementsSection: React.FC = () => {
  const { announcements, language, isRtl } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeItems = announcements.filter((a) => a.active !== false);
  if (activeItems.length === 0) return null;

  const safeIndex = activeIndex % activeItems.length;
  const current = activeItems[safeIndex];
  const isExternal = /^https?:\/\//i.test(current.link || '');
  const hasLink = Boolean(current.link && current.link.trim().length > 0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % activeItems.length);
  };

  const triggerLabel = language === 'ar' ? 'متابعة الإعلان' : 'Suivre le lien';

  return (
    <section className="relative py-14 sm:py-20 lg:py-24 bg-[#FFFFFF] border-y border-[#103B30]/10 overflow-x-clip">
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
        {/* Clean Minimal Section Header on pure white */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8E7132]">
              <span className="w-8 h-[1px] bg-[#B99A53]" aria-hidden="true" />
              <span>{language === 'ar' ? 'إعلانات الأكاديمية' : 'Annonces Officielles'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-medium font-display text-[#103B30] leading-tight">
              {language === 'ar' ? 'آخر الأخبار والعروض' : 'À la Une de l’École'}
            </h2>
          </div>

          {activeItems.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono tabular-nums text-[#525E58] mr-1">
                {String(safeIndex + 1).padStart(2, '0')} / {String(activeItems.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                className="w-9 h-9 rounded-full border border-[#103B30]/20 bg-[#FFFFFF] hover:bg-[#103B30] hover:text-[#FFFFFF] text-[#103B30] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={language === 'ar' ? 'الإعلان السابق' : 'Annonce précédente'}
              >
                <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-9 h-9 rounded-full border border-[#103B30]/20 bg-[#FFFFFF] hover:bg-[#103B30] hover:text-[#FFFFFF] text-[#103B30] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={language === 'ar' ? 'الإعلان التالي' : 'Annonce suivante'}
              >
                <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </div>

        {/* Floating Responsive Cloud (Nuage) Announcement Article */}
        <div className="relative py-2">
          <article className="animate-ann-cloud-float relative px-9 py-16 sm:px-16 sm:py-20 lg:px-20 lg:py-16 xl:px-24 xl:py-20">
            {/* Mobile Cloud SVG Border (< sm) */}
            <svg
              viewBox="0 0 420 760"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="block sm:hidden pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_18px_32px_rgba(16,59,48,0.12)]"
            >
              <path
                d={MOBILE_CLOUD_PATH}
                fill="#FFFFFF"
                stroke="#B99A53"
                strokeWidth="1.9"
                vectorEffect="non-scaling-stroke"
                className="animate-ann-cloud-stroke"
              />
              <path
                d={MOBILE_CLOUD_PATH}
                fill="none"
                stroke="#103B30"
                strokeWidth="1"
                strokeOpacity="0.1"
                transform="translate(12 16) scale(0.945 0.955)"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Tablet Cloud SVG Border (sm -> lg) */}
            <svg
              viewBox="0 0 760 790"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden sm:block lg:hidden pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_20px_38px_rgba(16,59,48,0.12)]"
            >
              <path
                d={TABLET_CLOUD_PATH}
                fill="#FFFFFF"
                stroke="#B99A53"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
                className="animate-ann-cloud-stroke"
              />
              <path
                d={TABLET_CLOUD_PATH}
                fill="none"
                stroke="#103B30"
                strokeWidth="1"
                strokeOpacity="0.1"
                transform="translate(18 18) scale(0.952 0.955)"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Desktop Wide Cloud SVG Border (lg+) */}
            <svg
              viewBox="0 0 1200 560"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_24px_44px_rgba(16,59,48,0.12)]"
            >
              <path
                d={WIDE_CLOUD_PATH}
                fill="#FFFFFF"
                stroke="#B99A53"
                strokeWidth="2.1"
                vectorEffect="non-scaling-stroke"
                className="animate-ann-cloud-stroke"
              />
              <path
                d={WIDE_CLOUD_PATH}
                fill="none"
                stroke="#103B30"
                strokeWidth="1"
                strokeOpacity="0.1"
                transform="translate(24 14) scale(0.96 0.95)"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-9 lg:gap-10 xl:gap-12 items-center">
              {/* Column 1: Photo with exact Boutique article arched double-line border */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="group relative w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[330px] bg-[#FFFFFF] border border-[#103B30]/20 rounded-t-[170px] rounded-b-[28px] p-2.5 sm:p-3 transition-all duration-300 hover:border-[#B99A53]">
                  <div className="border border-[#B99A53]/45 rounded-t-[158px] rounded-b-[20px] p-3 sm:p-4 bg-[#F6F4ED]/35">
                    <div className="aspect-[4/3.6] rounded-t-[146px] rounded-b-lg bg-[#ECE8DB] overflow-hidden border border-[#103B30]/12">
                      {current.image ? (
                        <img
                          src={current.image}
                          alt={current.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-[#FFFFFF] text-[#103B30] gap-3 p-6 text-center">
                          <Megaphone className="w-10 h-10 text-[#B99A53]" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: Clean White Editorial Content + Single Hunched Old Man with Cane */}
              <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
                {/* Calm Announcement Kicker */}
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E7132]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B99A53] opacity-70" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B99A53]" />
                  </span>
                  <Megaphone className="w-3.5 h-3.5 text-[#B99A53] shrink-0" />
                  <span>{language === 'ar' ? 'إعلان رسمي' : 'Annonce Officielle'}</span>
                  <span aria-hidden="true" className="text-[#103B30]/25">·</span>
                  <span className="font-mono text-[#525E58] tracking-[0.12em]">
                    {new Date(current.createdAt).toLocaleDateString('fr-FR')}
                  </span>
                </div>

                {/* Headline in Forest Green */}
                <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-medium font-display text-[#103B30] leading-[1.22]">
                  {current.title}
                </h3>

                {/* Calm subtitle */}
                <p className="text-xs sm:text-sm text-[#525E58] leading-relaxed max-w-md">
                  {language === 'ar'
                    ? 'اضغط على الزر أدناه لاكتشاف كامل تفاصيل هذا الإعلان.'
                    : 'Cliquez sur le bouton ci-dessous pour découvrir tous les détails de cette annonce.'}
                </p>

                {/* Single Hunched Old Man with عكازة walking up, saying click here & tapping trigger */}
                <div className="flex flex-col sm:flex-row items-center sm:items-end justify-start gap-2 sm:gap-3 pt-1">
                  <OldManCaneStick language={language} />

                  {hasLink ? (
                    <a
                      href={current.link}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="animate-sf-old-btn-nudge relative overflow-hidden mb-2 px-7 py-3.5 rounded-full bg-[#103B30] hover:bg-[#0A261E] active:scale-95 text-[#FFFFFF] border border-[#B99A53] font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] inline-flex items-center justify-center gap-2.5 transition-colors shadow-[0_12px_26px_-10px_rgba(16,59,48,0.45)] cursor-pointer shrink-0"
                    >
                      <span
                        aria-hidden="true"
                        className="animate-ann-sheen pointer-events-none absolute inset-y-0 -left-full w-1/2 bg-gradient-to-r from-transparent via-[#B99A53]/35 to-transparent skew-x-[-20deg]"
                      />
                      <span className="relative z-10">{triggerLabel}</span>
                      <ExternalLink
                        className={`relative z-10 w-4 h-4 text-[#B99A53] shrink-0 ${isRtl ? '-scale-x-100' : ''}`}
                      />
                    </a>
                  ) : (
                    <div className="animate-sf-old-btn-nudge mb-2 px-7 py-3.5 rounded-full bg-[#103B30] text-[#FFFFFF] border border-[#B99A53] font-semibold text-xs uppercase tracking-[0.15em] inline-flex items-center gap-2 shrink-0">
                      <Megaphone className="w-4 h-4 text-[#B99A53] shrink-0" />
                      <span>{language === 'ar' ? 'إعلان رسمي' : 'Annonce Officielle'}</span>
                    </div>
                  )}
                </div>

                {/* Subtle pagination dots */}
                {activeItems.length > 1 && (
                  <div className="flex items-center gap-2 pt-2 border-t border-[#103B30]/10">
                    {activeItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={language === 'ar' ? `عرض الإعلان ${idx + 1}` : `Voir l'annonce ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === safeIndex
                            ? 'w-8 bg-[#103B30]'
                            : 'w-2 bg-[#103B30]/20 hover:bg-[#B99A53]'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Soft breathing shadow directly beneath the floating cloud article */}
          <div
            aria-hidden="true"
            className="animate-ann-cloud-shadow mx-auto mt-2 h-4 w-3/4 max-w-[820px] rounded-full bg-[#103B30]/10 blur-lg"
          />
        </div>
      </div>
    </section>
  );
};
