import React from 'react';
import { useApp } from '../context/AppContext';
import { MessageCircle } from 'lucide-react';
import { StickFigureGuide } from './StickFigureGuide';

export const FloatingWhatsApp: React.FC = () => {
  const { settings, language } = useApp();

  const cleanNumber = settings.whatsapp.replace(/[^0-9]/g, '');

  const prefilledMessage =
    language === 'ar'
      ? 'السلام عليكم، أود الاستفسار عن برامج ودورات مدرسة الشيف بن زازة بمستغانم.'
      : 'Bonjour, je souhaite obtenir des informations sur les formations de l’École Chef Benzaza à Mostaganem.';

  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(prefilledMessage)}`;

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-4 right-4 rtl:right-auto rtl:left-4 sm:bottom-6 sm:right-6 rtl:sm:right-auto rtl:sm:left-6 z-40 whatsapp-floating-btn flex flex-col items-end"
    >
      <StickFigureGuide
        variant="click-here"
        surface="light"
        compact
        pointDirection="down"
        labelFr="Allez, écrivez-nous !"
        labelAr="هيّا، راسلنا!"
        className="hidden sm:inline-flex -mb-1.5 mr-1 rtl:mr-0 rtl:ml-1"
      />
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contacter l'École Chef Benzaza sur WhatsApp"
        className="flex items-center gap-2.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] px-4 py-3 border border-[#B99A53]/60 shadow-md transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#B99A53]" />
        <span className="hidden sm:inline text-[11px] font-semibold uppercase tracking-[0.14em]">
          WhatsApp
        </span>
      </a>
    </aside>
  );
};
