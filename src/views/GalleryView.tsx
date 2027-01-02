import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GalleryItem } from '../types';
import { X, ZoomIn } from 'lucide-react';
import { StickFigureGuide } from '../components/StickFigureGuide';

export const GalleryView: React.FC = () => {
  const { gallery, t, language } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const categories = [
    { id: 'all', label: t('all') },
    { id: 'pastry', label: t('categoryPastry') },
    { id: 'pizza', label: t('categoryPizza') },
    { id: 'culinary', label: t('categoryCulinary') },
    { id: 'hair', label: t('categoryHair') },
    { id: 'it', label: t('categoryIt') },
  ];

  const filteredGallery = gallery.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="bg-[#FFFFFF] text-[#10241E] py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Header */}
        <header className="pb-8 border-b border-[#103B30]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              Portfolio &amp; Travaux Pratiques
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
              {t('galleryTitle')}
            </h1>
            <p className="text-sm text-[#525E58] leading-relaxed">
              {t('gallerySubtitle')}. Réalisations exécutées par nos apprenants en conditions réelles d&apos;atelier à Mostaganem.
            </p>
          </div>
          <StickFigureGuide
            variant="click-here"
            surface="light"
            pointDirection="down"
            compact
            labelFr="Allez, admirez !"
            labelAr="هيّا، شاهد الأعمال!"
            className="shrink-0"
          />
        </header>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#103B30] text-[#F6F4ED] border-[#103B30]'
                  : 'bg-[#FFFFFF] text-[#525E58] border-[#103B30]/14 hover:border-[#103B30] hover:text-[#103B30]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Creative Mixed-Size Editorial Exhibition Wall */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-10 items-start pt-4">
          {filteredGallery.map((item, idx) => {
            const total = filteredGallery.length;
            const pattern = idx % 5;
            const itemNum = String(idx + 1).padStart(2, '0');

            // Balanced column span even when filtered down to 1–2 pieces
            const colSpanClass =
              total === 1
                ? 'md:col-span-8 md:col-start-3'
                : total === 2
                  ? 'md:col-span-6'
                  : pattern === 0
                    ? 'md:col-span-7'
                    : pattern === 1
                      ? 'md:col-span-5 md:mt-8'
                      : pattern === 2
                        ? 'md:col-span-4'
                        : pattern === 3
                          ? 'md:col-span-4 md:mt-10'
                          : 'md:col-span-4 md:mt-3';

            const ZoomBadge = (
              <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-[#103B30]/95 text-[#B99A53] border border-[#B99A53]/65 shadow-md">
                <ZoomIn className="w-4 h-4" />
              </div>
            );

            // STYLE 0 — Wide Panoramic with Offset Deep-Green Plate & Gold L-Brackets
            if (pattern === 0) {
              return (
                <figure
                  key={item.id}
                  onClick={() => setPreviewItem(item)}
                  className={`${colSpanClass} group cursor-pointer space-y-4`}
                >
                  <div className="relative">
                    {/* Solid Forest Green Architectural Backplate */}
                    <div
                      aria-hidden="true"
                      className="hidden sm:block absolute inset-0 translate-x-3 translate-y-3 rtl:-translate-x-3 bg-[#103B30] transition-transform duration-300 group-hover:translate-x-4 group-hover:translate-y-4 rtl:group-hover:-translate-x-4"
                    />
                    {/* Fine Gold L-Bracket Corner Extensions */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2.5 -left-2.5 w-7 h-7 border-t-2 border-l-2 border-[#B99A53] z-20"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2.5 -right-2.5 w-7 h-7 border-t-2 border-r-2 border-[#B99A53] z-20"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-2.5 -left-2.5 w-7 h-7 border-b-2 border-l-2 border-[#B99A53] z-20"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-7 h-7 border-b-2 border-r-2 border-[#B99A53] z-20"
                    />

                    <div className="relative z-10 bg-[#FFFFFF] p-2.5 border border-[#103B30]/20">
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#ECE8DB]">
                        <img
                          src={item.image}
                          alt={item.title[language] || item.title.fr}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        {ZoomBadge}
                      </div>
                    </div>
                  </div>

                  <figcaption className="flex items-start justify-between gap-4 pt-2 sm:pl-1 sm:pr-3 rtl:sm:pl-3 rtl:sm:pr-1">
                    <div className="space-y-1">
                      <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
                        {item.category}
                      </div>
                      <h3 className="text-xl font-medium text-[#103B30] font-display leading-snug">
                        {item.title[language] || item.title.fr}
                      </h3>
                      {item.studentName && (
                        <p className="text-xs text-[#525E58]">{item.studentName}</p>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-[#8E7132] pt-1 shrink-0">
                      N° {itemNum}
                    </span>
                  </figcaption>
                </figure>
              );
            }

            // STYLE 1 — Tall Vertical Cathedral Arch Pedestal
            if (pattern === 1) {
              return (
                <figure
                  key={item.id}
                  onClick={() => setPreviewItem(item)}
                  className={`${colSpanClass} group cursor-pointer space-y-4`}
                >
                  <div className="relative mx-auto max-w-[380px] p-2.5 bg-[#FFFFFF] rounded-t-full border border-[#B99A53]/80 outline outline-1 outline-[#103B30]/18 outline-offset-4 shadow-[0_18px_36px_-18px_rgba(16,59,48,0.28)] transition-all duration-300 group-hover:border-[#103B30] group-hover:shadow-[0_22px_40px_-16px_rgba(16,59,48,0.36)]">
                    <div className="relative aspect-[3/3.8] overflow-hidden rounded-t-full bg-[#ECE8DB] border border-[#103B30]/12">
                      <img
                        src={item.image}
                        alt={item.title[language] || item.title.fr}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      {ZoomBadge}
                    </div>
                    {/* Decorative gold bottom plinth rule */}
                    <div className="flex items-center justify-center gap-2 pt-3 pb-1">
                      <span className="w-8 h-px bg-[#B99A53]/70" />
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#B99A53]" />
                      <span className="w-8 h-px bg-[#B99A53]/70" />
                    </div>
                  </div>

                  <figcaption className="text-center space-y-1 px-2">
                    <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
                      {itemNum} · {item.category}
                    </div>
                    <h3 className="text-lg font-medium text-[#103B30] font-display leading-snug">
                      {item.title[language] || item.title.fr}
                    </h3>
                    {item.studentName && (
                      <p className="text-xs text-[#525E58]">{item.studentName}</p>
                    )}
                  </figcaption>
                </figure>
              );
            }

            // STYLE 2 — Tilted Atelier Print (Pinned with Brass Gold Tape)
            if (pattern === 2) {
              return (
                <figure
                  key={item.id}
                  onClick={() => setPreviewItem(item)}
                  className={`${colSpanClass} group cursor-pointer pt-2`}
                >
                  <div className="relative bg-[#FFFFFF] p-3 pb-5 border border-[#103B30]/12 shadow-[0_14px_30px_-10px_rgba(16,59,48,0.22)] -rotate-[1.75deg] transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:-translate-y-1 group-hover:shadow-[0_20px_38px_-12px_rgba(16,59,48,0.3)]">
                    {/* Translucent Brushed-Gold Tape Strip */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-[#B99A53]/55 border border-[#B99A53]/70 -rotate-2 shadow-xs z-20"
                    />

                    <div className="relative aspect-square overflow-hidden bg-[#ECE8DB]">
                      <img
                        src={item.image}
                        alt={item.title[language] || item.title.fr}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      {ZoomBadge}
                    </div>

                    {/* Caption integrated right on the paper print bottom margin */}
                    <figcaption className="pt-4 px-1 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-[#8E7132]">
                        <span>{item.category}</span>
                        <span className="font-mono">N° {itemNum}</span>
                      </div>
                      <h3 className="text-lg font-medium text-[#103B30] font-display leading-snug">
                        {item.title[language] || item.title.fr}
                      </h3>
                      {item.studentName && (
                        <p className="text-xs text-[#525E58]">{item.studentName}</p>
                      )}
                    </figcaption>
                  </div>
                </figure>
              );
            }

            // STYLE 3 — Sculpted Oval Cameo Medallion Portrait
            if (pattern === 3) {
              return (
                <figure
                  key={item.id}
                  onClick={() => setPreviewItem(item)}
                  className={`${colSpanClass} group cursor-pointer space-y-4`}
                >
                  <div className="relative mx-auto max-w-[300px] p-2 rounded-full bg-[#FFFFFF] border-2 border-[#B99A53] ring-1 ring-[#103B30]/20 ring-offset-[6px] ring-offset-[#FFFFFF] shadow-[0_18px_36px_-14px_rgba(16,59,48,0.28)] transition-all duration-500 group-hover:scale-[1.02] group-hover:border-[#103B30]">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-full bg-[#ECE8DB] border border-[#B99A53]/45">
                      <img
                        src={item.image}
                        alt={item.title[language] || item.title.fr}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      />
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 opacity-0 group-hover:opacity-100 transition-opacity p-2 rounded-full bg-[#103B30]/95 text-[#B99A53] border border-[#B99A53]/65 shadow-md">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  <figcaption className="text-center space-y-1 px-2 pt-1">
                    <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
                      {itemNum} · {item.category}
                    </div>
                    <h3 className="text-lg font-medium text-[#103B30] font-display leading-snug">
                      {item.title[language] || item.title.fr}
                    </h3>
                    {item.studentName && (
                      <p className="text-xs text-[#525E58]">{item.studentName}</p>
                    )}
                  </figcaption>
                </figure>
              );
            }

            // STYLE 4 — Compact Landscape with Staggered Gold Backing Sheet & Dashed Frame
            return (
              <figure
                key={item.id}
                onClick={() => setPreviewItem(item)}
                className={`${colSpanClass} group cursor-pointer space-y-4 pt-3`}
              >
                <div className="relative rotate-[1.4deg] transition-transform duration-500 ease-out group-hover:rotate-0">
                  {/* Tilted Brushed-Gold Backing Sheet */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#B99A53]/30 border border-[#B99A53]/70 -rotate-[4deg] translate-y-1.5 transition-transform duration-500 group-hover:-rotate-[1.5deg]"
                  />

                  <div className="relative z-10 bg-[#FFFFFF] p-2.5 border border-[#103B30]/18 shadow-[0_12px_26px_-10px_rgba(16,59,48,0.22)]">
                    <div className="relative p-1.5 border border-dashed border-[#B99A53]/80">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE8DB]">
                        <img
                          src={item.image}
                          alt={item.title[language] || item.title.fr}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                        />
                        {ZoomBadge}
                      </div>
                    </div>
                  </div>
                </div>

                <figcaption className="space-y-1 px-1 pt-1">
                  <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8E7132]">
                    <span className="font-mono">{itemNum}</span>
                    <span className="w-4 h-px bg-[#B99A53]/70" />
                    <span>{item.category}</span>
                  </div>
                  <h3 className="text-lg font-medium text-[#103B30] font-display leading-snug">
                    {item.title[language] || item.title.fr}
                  </h3>
                  {item.studentName && (
                    <p className="text-xs text-[#525E58]">{item.studentName}</p>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0A261E]/85 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FFFFFF] border border-[#B99A53]/40 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-10 p-2 bg-[#103B30] text-[#F6F4ED] hover:text-[#B99A53] transition-colors cursor-pointer"
              aria-label={t('close')}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#FFFFFF] flex items-center justify-center p-4 sm:p-6">
              <img
                src={previewItem.image}
                alt={previewItem.title[language] || previewItem.title.fr}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-full object-contain"
              />
            </div>

            <div className="p-6 bg-[#FFFFFF] border-t border-[#103B30]/14 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#8E7132] font-semibold block mb-1">
                  Réalisation Étudiante · {previewItem.category}
                </span>
                <h3 className="text-xl font-medium text-[#103B30] font-display">
                  {previewItem.title[language] || previewItem.title.fr}
                </h3>
              </div>
              {previewItem.studentName && (
                <p className="text-xs text-[#525E58]">{previewItem.studentName}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
