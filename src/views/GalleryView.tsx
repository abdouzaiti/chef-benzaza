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
    <div className="bg-[#F6F4ED] text-[#10241E] py-12 sm:py-16">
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

        {/* Structured Photography Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((item) => (
            <figure
              key={item.id}
              onClick={() => setPreviewItem(item)}
              className="group cursor-pointer space-y-3"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ECE8DB] border border-[#103B30]/14">
                <img
                  src={item.image}
                  alt={item.title[language] || item.title.fr}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-[#103B30] text-[#B99A53]">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>

              <figcaption className="space-y-1">
                <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8E7132]">
                  {item.category}
                </div>
                <h3 className="text-lg font-medium text-[#103B30] font-display leading-snug">
                  {item.title[language] || item.title.fr}
                </h3>
                {item.studentName && (
                  <p className="text-xs text-[#525E58]">{item.studentName}</p>
                )}
              </figcaption>
            </figure>
          ))}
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

            <div className="bg-[#F6F4ED] flex items-center justify-center p-4 sm:p-6">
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
