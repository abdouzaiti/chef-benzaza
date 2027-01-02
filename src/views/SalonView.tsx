import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Clock, Calendar } from 'lucide-react';
import { StickFigureGuide } from '../components/StickFigureGuide';

interface SalonViewProps {
  onOpenBooking: (serviceId?: string) => void;
}

export const SalonView: React.FC<SalonViewProps> = ({ onOpenBooking }) => {
  const { services, t, language } = useApp();
  const [filter, setFilter] = useState<'all' | 'men' | 'women'>('all');

  const filteredServices = services.filter((s) => {
    if (filter === 'all') return true;
    return s.category === filter;
  });

  return (
    <div className="bg-[#F6F4ED] text-[#10241E] py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
        {/* Header */}
        <header className="pb-8 border-b border-[#103B30]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              Atelier d&apos;Application Coiffure &amp; Barbier
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
              {t('salonTitle')}
            </h1>
            <p className="text-sm text-[#525E58] leading-relaxed">
              {t('salonSubtitle')}. Un cadre moderne à Mostaganem pour prendre soin de votre style sous la supervision de nos maîtres formateurs.
            </p>
          </div>
          <StickFigureGuide
            variant="welcome"
            surface="light"
            compact
            labelFr="Bienvenue au Salon !"
            labelAr="مرحباً بكم في الصالون!"
            className="shrink-0"
          />
        </header>

        {/* Overlapping Editorial Showcase Split */}
        <section className="relative overflow-hidden">
          <div className="hidden lg:block absolute top-0 bottom-0 left-0 rtl:left-auto rtl:right-0 w-[68%] bg-[#103B30]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 bg-[#103B30] text-[#F6F4ED] p-8 sm:p-12 lg:p-14 lg:pr-16 rtl:lg:pr-14 rtl:lg:pl-16 space-y-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A53] block">
                Salon d&apos;Application École Benzaza
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium font-display leading-[1.12] text-[#F6F4ED]">
                L&apos;Élégance du{' '}
                <span className="border-b-2 border-dotted border-[#B99A53] pb-1">
                  Ciseau &amp; du Rasoir
                </span>
              </h2>
              <p className="text-sm text-[#F6F4ED]/82 leading-relaxed">
                Nos ateliers coiffure masculine et féminine sont équipés de postes professionnels, bacs de lavage ergonomiques et protocoles de stérilisation rigoureux sous supervision de nos maîtres formateurs.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#F6F4ED]/15">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#F6F4ED]/65 block">
                    Jours d&apos;ouverture
                  </span>
                  <strong className="text-xs text-[#F6F4ED] block mt-1">Samedi au Jeudi</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#F6F4ED]/65 block">
                    Créneaux disponibles
                  </span>
                  <strong className="text-xs text-[#B99A53] font-mono block mt-1">09h00 – 18h00</strong>
                </div>
              </div>

              <div className="pt-1 space-y-1">
                <StickFigureGuide
                  variant="click-here"
                  surface="dark"
                  pointDirection="down"
                  compact
                  labelFr="Allez, réservez !"
                  labelAr="هيّا، احجز موعدك!"
                  className="-mb-1.5"
                />
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="px-7 py-3.5 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] font-semibold text-xs uppercase tracking-[0.16em] rounded-full transition-colors cursor-pointer"
                >
                  {t('bookAppointment')}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 lg:py-10">
              <div className="aspect-[4/3] overflow-hidden bg-[#ECE8DB] border border-[#103B30]/15 shadow-sm">
                <img
                  src={
                    filter === 'women'
                      ? '/src/assets/images/women_hair_salon_1794580429739.jpg'
                      : '/src/assets/images/barber_coiffure_master_1794418834548.jpg'
                  }
                  alt="Atelier Coiffure et Barbier Chef Benzaza"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Segment Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all' as const, label: 'Toutes les prestations' },
            { id: 'men' as const, label: t('salonCategory_men') },
            { id: 'women' as const, label: t('salonCategory_women') },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#103B30] text-[#F6F4ED] border-[#103B30]'
                  : 'bg-[#FFFFFF] text-[#525E58] border-[#103B30]/14 hover:border-[#103B30] hover:text-[#103B30]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="bg-[#FFFFFF] border border-[#103B30]/14 grid grid-cols-1 sm:grid-cols-12 group"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#ECE8DB] border-b sm:border-b-0 sm:border-r rtl:sm:border-r-0 rtl:sm:border-l border-[#103B30]/10">
                <img
                  src={service.category === 'women' ? '/src/assets/images/women_hair_salon_1794580429739.jpg' : service.image}
                  alt={service.title[language] || service.title.fr}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8E7132] flex items-center gap-2">
                    <span>{service.category === 'men' ? 'Homme' : 'Femme'}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {service.durationMinutes} {t('approxMinutes')}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-[#103B30] font-display leading-snug">
                    {service.title[language] || service.title.fr}
                  </h3>

                  <p className="text-xs text-[#525E58] line-clamp-3 leading-relaxed">
                    {service.description[language] || service.description.fr}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#103B30]/10 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                      Tarif soin
                    </span>
                    <span className="text-base font-semibold font-mono text-[#103B30] tabular-nums">
                      {service.priceDZD} {t('dzd')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(service.id)}
                    className="px-4 py-2.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#B99A53]" />
                    <span>Réserver</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};
