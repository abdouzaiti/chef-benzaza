import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ExternalLink, ChevronLeft, ChevronRight, Megaphone } from 'lucide-react';

/**
 * Comedic animated stick figure that stands next to the announcement trigger button,
 * looping through:
 *  1. Tapping eagerly on the trigger
 *  2. Jumping up & getting angry (red anger vein!)
 *  3. Lunging forward & biting the trigger edge
 *  4. Recoiling, tumbling flat on its back with dizzy stars, then hopping back up
 */
const AnnouncementTriggerStick: React.FC<{
  side: 'left' | 'right';
}> = ({ side }) => {
  const isRight = side === 'right';
  const delayClass = isRight ? 'sf-ann-delay' : '';

  const haloStyle = {
    stroke: '#F6F4ED',
    strokeWidth: 6.2,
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

  return (
    <div
      dir="ltr"
      aria-hidden="true"
      className={`pointer-events-none select-none shrink-0 w-[68px] h-[74px] sm:w-[82px] sm:h-[88px] flex items-end justify-center ${delayClass}`}
    >
      <svg
        viewBox="0 0 92 92"
        className={`w-full h-full overflow-visible drop-shadow-[0_3px_6px_rgba(10,38,30,0.16)] ${
          isRight ? '-scale-x-100' : ''
        }`}
      >
        {/* Subtle ground line under feet */}
        <line
          x1="8"
          y1="86"
          x2="82"
          y2="86"
          stroke="#B99A53"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />

        {/* Animated full body performing Tap -> Angry Jump -> Bite -> Fall -> Recover */}
        <g className="animate-sf-ann-body">
          {/* Legs */}
          <path d="M 40 60 L 29 85 M 40 60 L 51 85" {...haloStyle} />
          <path d="M 40 60 L 29 85 M 40 60 L 51 85" {...inkStyle} />

          {/* Torso leaning forward toward the trigger on the right */}
          <path d="M 40 60 L 44 37" {...haloStyle} />
          <path d="M 40 60 L 44 37" {...inkStyle} />

          {/* Back stabilizing arm */}
          <path d="M 43 42 L 26 50 L 22 41" {...haloStyle} />
          <path d="M 43 42 L 26 50 L 22 41" {...inkStyle} />

          {/* Front tapping / lunging arm */}
          <g className="animate-sf-ann-arm">
            <path d="M 44 41 L 64 43 L 80 42" {...haloStyle} />
            <path d="M 44 41 L 64 43 L 80 42" {...inkStyle} />
            <circle cx="81" cy="42" r="2.8" fill="#B99A53" stroke="#103B30" strokeWidth="1.2" />
          </g>

          {/* Head */}
          <circle cx="46" cy="26" r="8.2" fill="#F6F4ED" stroke="#103B30" strokeWidth="2.9" />

          {/* Friendly eyes (normal beat) */}
          <g className="animate-sf-ann-calm-face">
            <circle cx="49" cy="24.5" r="1.2" fill="#103B30" />
            <path d="M 47 29.5 Q 50 31.5 52.5 29" fill="none" stroke="#103B30" strokeWidth="1.3" strokeLinecap="round" />
          </g>

          {/* Angry furrowed brows + yelling/biting mouth (angry & bite beats) */}
          <g className="animate-sf-ann-angry-face">
            <path d="M 44.5 22 L 49.5 24 M 52.5 22 L 49.8 24" stroke="#C0392B" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="49" cy="25.5" r="1.3" fill="#103B30" />
            {/* Wide chomping mouth with tiny teeth */}
            <path
              d="M 48 28.5 L 55 27.5 L 55 32.5 L 48 31.5 Z"
              fill="#FFFFFF"
              stroke="#C0392B"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          </g>

          {/* Popping comic anger vein (💢) above head during Angry/Jump beat */}
          <g className="animate-sf-ann-anger">
            <path
              d="M 55 11 L 58 14 L 61 11 M 55 19 L 58 16 L 61 19"
              fill="none"
              stroke="#C0392B"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Chomp bite burst lines right at the trigger edge during Bite beat */}
          <g className="animate-sf-ann-bite">
            <path d="M 80 33 L 88 28 M 82 41 L 91 41 M 80 49 L 88 54" stroke="#B99A53" strokeWidth="2" strokeLinecap="round" />
            <path d="M 76 37 L 82 41 L 76 45" fill="none" stroke="#C0392B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Spinning dizzy stars above head during Fall beat */}
          <g className="animate-sf-ann-stars">
            <path d="M 38 11 L 38 17 M 35 14 L 41 14" stroke="#B99A53" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M 51 8 L 51 13 M 48.5 10.5 L 53.5 10.5" stroke="#B99A53" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="44" cy="6" r="1.4" fill="#103B30" />
          </g>
        </g>

        {/* Tap ring ripple right next to the trigger button during Tap beat */}
        <circle
          cx="82"
          cy="42"
          r="5"
          fill="none"
          stroke="#B99A53"
          strokeWidth="2"
          className="animate-sf-ann-tap-ring"
        />
      </svg>
    </div>
  );
};

export const AnnouncementsSection: React.FC = () => {
  const { announcements, language } = useApp();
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

  const triggerLabel = language === 'ar' ? 'اضغط هنا لمتابعة الإعلان' : 'Découvrir / Suivre le lien';

  return (
    <section className="py-14 sm:py-20 bg-[#F6F4ED] border-y border-[#103B30]/12 overflow-hidden">
      <div className="max-w-[1180px] mx-auto px-5 sm:px-8 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E7132] mb-1.5">
              <Megaphone className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'إعلانات الأكاديمية' : 'Annonces Officielles'}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium font-display text-[#103B30]">
              {language === 'ar' ? 'آخر الأخبار والعروض' : 'À la Une de l’École'}
            </h2>
          </div>

          {activeItems.length > 1 && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-[#525E58] mr-1">
                {safeIndex + 1} / {activeItems.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                className="w-9 h-9 border border-[#103B30]/25 bg-white hover:bg-[#103B30] hover:text-[#F6F4ED] text-[#103B30] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Annonce précédente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-9 h-9 border border-[#103B30]/25 bg-white hover:bg-[#103B30] hover:text-[#F6F4ED] text-[#103B30] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Annonce suivante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Main Announcement Showcase */}
        <article className="bg-[#FFFFFF] border border-[#103B30]/15 grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-sm">
          {/* Announcement Image */}
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto min-h-[240px] sm:min-h-[300px] bg-[#ECE8DB] overflow-hidden border-b lg:border-b-0 lg:border-r rtl:lg:border-r-0 rtl:lg:border-l border-[#103B30]/12">
            {current.image ? (
              <img
                src={current.image}
                alt={current.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#103B30] text-[#B99A53]">
                <Megaphone className="w-12 h-12 opacity-70" />
              </div>
            )}
          </div>

          {/* Content + Trigger flanked by TWO animated Stick Figures */}
          <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center items-center text-center space-y-6">
            <div className="space-y-2 max-w-md">
              <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8E7132] block">
                {new Date(current.createdAt).toLocaleDateString('fr-FR')}
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium font-display text-[#103B30] leading-snug">
                {current.title}
              </h3>
            </div>

            {/* Trigger Row with Left & Right Comedic Stick Figures */}
            <div className="w-full flex items-end justify-center gap-1 sm:gap-2.5 pt-2">
              <AnnouncementTriggerStick side="left" />

              {hasLink ? (
                <a
                  href={current.link}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="mb-3 px-5 sm:px-7 py-3.5 sm:py-4 bg-[#103B30] hover:bg-[#0A261E] active:scale-95 text-[#F6F4ED] border-2 border-[#B99A53] font-semibold text-xs sm:text-sm uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-all shadow-md max-w-[230px] sm:max-w-[270px] text-center leading-tight cursor-pointer"
                >
                  <span>{triggerLabel}</span>
                  <ExternalLink className="w-4 h-4 text-[#B99A53] shrink-0" />
                </a>
              ) : (
                <div className="mb-3 px-5 sm:px-7 py-3.5 bg-[#103B30] text-[#F6F4ED] border-2 border-[#B99A53] font-semibold text-xs uppercase tracking-[0.12em] inline-flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-[#B99A53] shrink-0" />
                  <span>{language === 'ar' ? 'إعلان رسمي' : 'Annonce Officielle'}</span>
                </div>
              )}

              <AnnouncementTriggerStick side="right" />
            </div>

            {activeItems.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-1">
                {activeItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Voir l'annonce ${idx + 1}`}
                    className={`h-2 transition-all cursor-pointer ${
                      idx === safeIndex
                        ? 'w-7 bg-[#103B30]'
                        : 'w-2 bg-[#103B30]/25 hover:bg-[#B99A53]'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    </section>
  );
};
