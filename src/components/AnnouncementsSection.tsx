import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, ChevronLeft, ChevronRight, Megaphone } from 'lucide-react';

/**
 * Single hunched old-man stick figure (محني) walking slowly with a curved
 * wooden/gold walking cane (عكازة), stopping right in front of the trigger
 * button, speaking "Cliquez ici !" / "اضغط هنا!" in the active app language,
 * and rhythmically tapping the trigger edge with his cane.
 */
const OldManCaneStick: React.FC<{
  language: 'fr' | 'ar';
}> = ({ language }) => {
  const isAr = language === 'ar';
  const speechText = isAr ? 'اضغط هنا!' : 'Cliquez ici !';

  const halo = {
    stroke: '#103B30',
    strokeWidth: 5.8,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    fill: 'none',
  };

  const creamInk = {
    stroke: '#F6F4ED',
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
      {/* Subtle gold ground track the old man shuffles along */}
      <div className="absolute bottom-[7px] left-1 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#B99A53]/50 to-[#B99A53]/90 rtl:bg-gradient-to-l" />

      {/* Moving wrapper: shuffles forward -> stops right at trigger edge */}
      <div className="animate-sf-old-walk relative w-[88px] h-[106px] flex items-end justify-center">
        {/* Crisp speech bubble (outside SVG flip so Arabic/French text is never mirrored) */}
        <div
          className={`animate-sf-old-bubble absolute -top-2 z-20 whitespace-nowrap px-3 py-1 rounded-full bg-[#F6F4ED] text-[#103B30] border border-[#B99A53] shadow-[0_6px_16px_rgba(10,38,30,0.45)] text-[11px] font-bold tracking-wide ${
            isAr ? 'left-0' : 'right-0'
          }`}
        >
          {speechText}
          <span
            className={`absolute -bottom-[5px] w-2.5 h-2.5 bg-[#F6F4ED] border-b border-r border-[#B99A53] rotate-45 ${
              isAr ? 'left-5' : 'right-5'
            }`}
          />
        </div>

        {/* Hunched Old Man SVG with walking cane (عكازة) */}
        <svg
          viewBox="0 0 100 96"
          className={`w-[88px] h-[88px] overflow-visible drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)] ${
            isAr ? '-scale-x-100' : ''
          }`}
        >
          {/* Body bob group (careful stooped shuffle bob) */}
          <g className="animate-sf-old-bob">
            {/* Back leg */}
            <g className="animate-sf-old-leg-back">
              <path d="M 35 61 L 28 74 L 25 89" {...halo} />
              <path d="M 35 61 L 28 74 L 25 89" {...creamInk} />
              <path d="M 25 89 L 31 89" {...creamInk} />
            </g>

            {/* Front leg */}
            <g className="animate-sf-old-leg-front">
              <path d="M 35 61 L 40 74 L 38 89" {...halo} />
              <path d="M 35 61 L 40 74 L 38 89" {...creamInk} />
              <path d="M 38 89 L 45 89" {...creamInk} />
            </g>

            {/* Back arm resting lightly behind bent back (classic hunched elder posture) */}
            <path d="M 39 46 L 26 51 L 27 57" {...halo} />
            <path d="M 39 46 L 26 51 L 27 57" {...creamInk} />

            {/* Hunched / stooped curved spine (محني) */}
            <path d="M 35 61 Q 36 42 54 34" {...halo} />
            <path d="M 35 61 Q 36 42 54 34" {...creamInk} />

            {/* Gentle head tilted forward */}
            <g className="animate-sf-old-head">
              {/* Soft white hair tuft on back of head */}
              <path
                d="M 52 24 C 48 25 46 30 49 34"
                fill="none"
                stroke="#F6F4ED"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              {/* Head */}
              <circle
                cx="59"
                cy="29"
                r="8.2"
                fill="#F6F4ED"
                stroke="#0A261E"
                strokeWidth="1.6"
              />
              {/* White eyebrows */}
              <path
                d="M 59 25 L 64.5 25.5"
                stroke="#8E7132"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              {/* Classic round spectacles */}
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
              {/* Friendly mustache & small elder beard */}
              <path
                d="M 59.5 32.8 Q 62.5 31.2 66.2 33.1"
                fill="none"
                stroke="#8E7132"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d="M 59.8 34.4 Q 63 38.2 65.5 34.2"
                fill="#F6F4ED"
                stroke="#8E7132"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              {/* Traditional subtle fez / cap rim */}
              <path
                d="M 52 23.5 Q 58 18.2 65 22.8"
                fill="#B99A53"
                stroke="#0A261E"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </g>

            {/* Front arm + walking cane (عكازة) — plants during walk, lifts & taps trigger when stopped */}
            <g className="animate-sf-old-cane-arm">
              {/* Arm reaching forward to hold cane */}
              <path d="M 48 40 L 60 49 L 69 49" {...halo} />
              <path d="M 48 40 L 60 49 L 69 49" {...creamInk} />

              {/* Curved-handle walking cane (عكازة) */}
              <g className="animate-sf-old-cane">
                {/* Dark outline for contrast */}
                <path
                  d="M 65.5 49 C 65.5 44.5 72.5 44.5 72.5 49 L 75 89"
                  fill="none"
                  stroke="#0A261E"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                {/* Warm antique gold / wooden cane */}
                <path
                  d="M 65.5 49 C 65.5 44.5 72.5 44.5 72.5 49 L 75 89"
                  fill="none"
                  stroke="#B99A53"
                  strokeWidth="3.1"
                  strokeLinecap="round"
                />
                {/* Highlight shine on crook handle */}
                <path
                  d="M 66.8 47.4 C 67.8 45.4 70.6 45.4 71.5 47.4"
                  fill="none"
                  stroke="#F6F4ED"
                  strokeWidth="1"
                  strokeLinecap="round"
                  opacity="0.7"
                />
                {/* Brass ferrule tip */}
                <circle cx="75" cy="89" r="1.9" fill="#F6F4ED" />
              </g>

              {/* Hand clasping the cane handle */}
              <circle
                cx="69"
                cy="49"
                r="2.6"
                fill="#F6F4ED"
                stroke="#0A261E"
                strokeWidth="1.2"
              />
            </g>
          </g>

          {/* Expanding gold tap ripple right where the عكازة hits the trigger edge */}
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
              stroke="#F6F4ED"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </div>
    </div>
  );
};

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
    <section className="relative py-16 sm:py-24 bg-[#F6F4ED] border-y border-[#103B30]/12 overflow-hidden">
      {/* Subtle architectural line ornaments matching the academy identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full border border-[#B99A53]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-20 w-80 h-80 rounded-full border border-[#103B30]/10"
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-5 sm:px-8 space-y-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#8E7132]">
              <span className="w-8 h-[1px] bg-[#B99A53]" aria-hidden="true" />
              <span>{language === 'ar' ? 'إعلانات الأكاديمية' : 'Annonces Officielles'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium font-display text-[#103B30] leading-tight">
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
                className="w-10 h-10 rounded-full border border-[#103B30]/25 bg-white hover:bg-[#103B30] hover:text-[#F6F4ED] text-[#103B30] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={language === 'ar' ? 'الإعلان السابق' : 'Annonce précédente'}
              >
                <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-[#103B30]/25 bg-white hover:bg-[#103B30] hover:text-[#F6F4ED] text-[#103B30] flex items-center justify-center transition-colors cursor-pointer"
                aria-label={language === 'ar' ? 'الإعلان التالي' : 'Annonce suivante'}
              >
                <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </div>

        {/* Sculpted Editorial Showcase — Couture Arched Portrait + Forest Green Narrative Card */}
        <article className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* Column 1: Refined Arched Portrait Frame (Boutique / Formations DNA) */}
          <div className="lg:col-span-5 relative z-20 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[330px] sm:max-w-[360px] lg:-mr-10 rtl:lg:mr-0 rtl:lg:-ml-10">
              {/* Outer fine architectural double-line arch */}
              <div className="bg-[#FFFFFF] border border-[#103B30]/22 rounded-t-[180px] rounded-b-[28px] p-2.5 shadow-[0_24px_50px_-14px_rgba(10,38,30,0.28)]">
                <div className="relative border border-[#B99A53]/55 rounded-t-[170px] rounded-b-[20px] p-2 bg-[#F6F4ED]/60">
                  <div className="relative aspect-[4/4.35] rounded-t-[162px] rounded-b-[14px] overflow-hidden bg-[#103B30]">
                    {current.image ? (
                      <img
                        src={current.image}
                        alt={current.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#103B30] text-[#B99A53] gap-3 p-6 text-center">
                        <img
                          src="/logo.png"
                          alt="Chef Benzaza"
                          className="h-16 w-auto object-contain opacity-90"
                        />
                        <Megaphone className="w-7 h-7 opacity-75" />
                      </div>
                    )}
                    {/* Subtle warm vignette along bottom arch edge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A261E]/45 to-transparent"
                    />
                  </div>

                  {/* Minimal gold diamond corner accents */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 left-4 w-2 h-2 rotate-45 bg-[#B99A53] shadow-[0_0_6px_rgba(185,154,83,0.8)]"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-4 right-4 w-2 h-2 rotate-45 bg-[#B99A53] shadow-[0_0_6px_rgba(185,154,83,0.8)]"
                  />
                </div>
              </div>

              {/* Sculpted Floating Edition Number */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#103B30] border border-[#B99A53] text-[#B99A53] text-[10px] font-mono tracking-[0.2em] shadow-md"
              >
                {String(safeIndex + 1).padStart(2, '0')} · {new Date(current.createdAt).toLocaleDateString('fr-FR')}
              </div>
            </div>
          </div>

          {/* Column 2: Forest Green Editorial Card with Single Hunched Old Man + Cane Trigger */}
          <div className="lg:col-span-7 relative z-10 bg-[#103B30] text-[#F6F4ED] rounded-tl-[24px] rounded-br-[64px] rounded-tr-[64px] rounded-bl-[24px] rtl:rounded-tl-[64px] rtl:rounded-tr-[24px] rtl:rounded-bl-[64px] rtl:rounded-br-[24px] border-2 border-[#B99A53]/70 ring-[6px] ring-[#0A261E]/90 shadow-[0_24px_50px_-14px_rgba(10,38,30,0.45)] p-3 sm:p-4 lg:pl-16 rtl:lg:pl-4 rtl:lg:pr-16">
            <div className="border border-[#B99A53]/35 rounded-tl-[16px] rounded-br-[52px] rounded-tr-[52px] rounded-bl-[16px] rtl:rounded-tl-[52px] rtl:rounded-tr-[16px] rtl:rounded-bl-[52px] rtl:rounded-br-[16px] px-6 sm:px-10 py-8 sm:py-11 flex flex-col justify-center space-y-6">
              {/* Top Kicker Row */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A53]">
                  <Megaphone className="w-3.5 h-3.5" />
                  <span>{language === 'ar' ? 'إعلان رسمي' : 'Annonce Officielle'}</span>
                </div>
                <span className="text-[11px] font-mono text-[#F6F4ED]/60">
                  {language === 'ar' ? 'مستغانم' : 'Mostaganem'}
                </span>
              </div>

              {/* Ornament Line Divider */}
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-10 bg-[#B99A53]/75" />
                <span className="w-1.5 h-1.5 rotate-45 bg-[#B99A53]" />
                <span className="h-[1px] flex-1 bg-gradient-to-r from-[#B99A53]/45 to-transparent rtl:bg-gradient-to-l" />
              </div>

              {/* Title with dotted antique-gold editorial underline */}
              <h3 className="text-2xl sm:text-3xl lg:text-[2.15rem] font-medium font-display text-[#F6F4ED] leading-[1.22]">
                <span className="border-b-2 border-dotted border-[#B99A53]/85 pb-1">
                  {current.title}
                </span>
              </h3>

              {/* Single Hunched Old Man with عكازة walking up, saying "Cliquez ici !" / "اضغط هنا!" & tapping the trigger */}
              <div className="flex flex-col sm:flex-row items-center sm:items-end justify-start gap-2 sm:gap-3 pt-3">
                <OldManCaneStick language={language} />

                {hasLink ? (
                  <a
                    href={current.link}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="animate-sf-old-btn-nudge mb-2 px-7 py-3.5 rounded-full bg-[#B99A53] hover:bg-[#C9AA63] active:scale-95 text-[#0A261E] font-semibold text-xs sm:text-sm uppercase tracking-[0.15em] inline-flex items-center justify-center gap-2.5 transition-colors shadow-[0_10px_24px_-6px_rgba(185,154,83,0.45)] border border-[#F6F4ED]/35 cursor-pointer shrink-0"
                  >
                    <span>{triggerLabel}</span>
                    <ExternalLink className={`w-4 h-4 shrink-0 ${isRtl ? '-scale-x-100' : ''}`} />
                  </a>
                ) : (
                  <div className="animate-sf-old-btn-nudge mb-2 px-7 py-3.5 rounded-full bg-[#B99A53]/90 text-[#0A261E] font-semibold text-xs uppercase tracking-[0.15em] inline-flex items-center gap-2 shrink-0">
                    <Megaphone className="w-4 h-4 shrink-0" />
                    <span>{language === 'ar' ? 'إعلان رسمي' : 'Annonce Officielle'}</span>
                  </div>
                )}
              </div>

              {/* Dots navigation when multiple announcements exist */}
              {activeItems.length > 1 && (
                <div className="flex items-center gap-2 pt-2 border-t border-[#F6F4ED]/12">
                  {activeItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={language === 'ar' ? `عرض الإعلان ${idx + 1}` : `Voir l'annonce ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-8 bg-[#B99A53]'
                          : 'w-2 bg-[#F6F4ED]/30 hover:bg-[#B99A53]/65'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
