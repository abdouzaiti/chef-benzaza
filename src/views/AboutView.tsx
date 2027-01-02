import React from 'react';
import { useApp } from '../context/AppContext';
import { StickFigureGuide } from '../components/StickFigureGuide';

interface AboutViewProps {
  onNavigate: (view: string) => void;
  onOpenRegistration: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenRegistration }) => {
  const { t, language, courses } = useApp();

  return (
    <div className="bg-[#FFFFFF] text-[#10241E] py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-16 sm:space-y-24">
        {/* Header */}
        <header className="pb-8 border-b border-[#103B30]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              Histoire &amp; Savoir-Faire
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
              L&apos;Académie Professionnelle Chef Benzaza
            </h1>
            <p className="text-sm sm:text-base text-[#525E58] leading-relaxed">
              {t('slogan')} — Un engagement institutionnel pour la transmission rigoureuse des arts culinaires, de la pâtisserie et des métiers d&apos;artisanat à Mostaganem.
            </p>
          </div>
          <StickFigureGuide
            variant="welcome"
            surface="light"
            compact
            labelFr="Bienvenue à l'école !"
            labelAr="أهلاً بكم في المدرسة!"
            className="shrink-0"
          />
        </header>

        {/* Founder Narrative Overlapping Split */}
        <section className="relative overflow-hidden">
          <div className="hidden lg:block absolute top-0 bottom-0 left-0 rtl:left-auto rtl:right-0 w-[68%] bg-[#103B30]" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 bg-[#103B30] text-[#F6F4ED] p-8 sm:p-12 lg:p-14 lg:pr-16 rtl:lg:pr-14 rtl:lg:pl-16 space-y-6">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A53] block">
                Fondation &amp; Vision
              </span>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#F6F4ED] font-display leading-tight">
                {t('aboutHistoryTitle')}
              </h2>
              <p className="text-sm text-[#F6F4ED]/82 leading-relaxed">
                {t('aboutHistoryDesc')}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#F6F4ED]/15">
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B99A53] block">
                    {t('aboutMissionTitle')}
                  </span>
                  <p className="text-xs text-[#F6F4ED]/78 leading-relaxed">
                    {t('aboutMissionDesc')}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B99A53] block">
                    {t('aboutVisionTitle')}
                  </span>
                  <p className="text-xs text-[#F6F4ED]/78 leading-relaxed">
                    {t('aboutVisionDesc')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 lg:py-10">
              <div className="aspect-[4/3] bg-[#ECE8DB] overflow-hidden border border-[#103B30]/15 shadow-sm">
                <img
                  src="/images/hero_chef_kitchen_1794418831073.jpg"
                  alt="Chef Benzaza dans les cuisines de l'école"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Facilities & Classrooms */}
        <section className="space-y-8">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              Équipements Pédagogiques
            </div>
            <h2 className="text-3xl font-medium text-[#103B30] font-display">
              {t('aboutFacilitiesTitle')}
            </h2>
            <p className="text-sm text-[#525E58]">{t('aboutFacilitiesDesc')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#103B30]/14 divide-y md:divide-y-0 md:divide-x rtl:md:divide-x-reverse divide-[#103B30]/14 bg-[#FFFFFF]">
            <div className="p-8 space-y-3">
              <span className="text-2xl font-display italic text-[#B99A53] block">01</span>
              <h3 className="text-xl font-medium text-[#103B30] font-display">
                Laboratoire de Pâtisserie &amp; Boulangerie
              </h3>
              <p className="text-xs text-[#525E58] leading-relaxed">
                Plans de travail en marbre et inox, laminoirs professionnels, cellules de refroidissement rapide, fours rotatifs et tempéreuses à chocolat.
              </p>
            </div>

            <div className="p-8 space-y-3">
              <span className="text-2xl font-display italic text-[#B99A53] block">02</span>
              <h3 className="text-xl font-medium text-[#103B30] font-display">
                Salon d&apos;Application Coiffure &amp; Barbier
              </h3>
              <p className="text-xs text-[#525E58] leading-relaxed">
                Postes de coiffage individuels avec grands miroirs biseautés, fauteuils barbier en cuir, stérilisateurs UV et bacs massants.
              </p>
            </div>

            <div className="p-8 space-y-3">
              <span className="text-2xl font-display italic text-[#B99A53] block">03</span>
              <h3 className="text-xl font-medium text-[#103B30] font-display">
                Laboratoire Informatique &amp; Four à Bois
              </h3>
              <p className="text-xs text-[#525E58] leading-relaxed">
                Postes informatiques modernes connectés, et espace pizzeria équipé d’un authentique four à sole napolitain.
              </p>
            </div>
          </div>
        </section>

        {/* Master Chefs & Instructors */}
        <section className="space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              Corps Pédagogique
            </div>
            <h2 className="text-3xl font-medium text-[#103B30] font-display">
              {t('aboutInstructorsTitle')}
            </h2>
            <p className="text-sm text-[#525E58]">{t('aboutInstructorsSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((c) => (
              <article
                key={c.id}
                className="bg-[#FFFFFF] border border-[#103B30]/14 flex flex-col"
              >
                <div className="aspect-[4/4.2] bg-[#ECE8DB] overflow-hidden border-b border-[#103B30]/10">
                  <img
                    src={c.instructor.image || c.image}
                    alt={c.instructor.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-2">
                  <h4 className="text-xl font-medium text-[#103B30] font-display">
                    {c.instructor.name}
                  </h4>
                  <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#8E7132]">
                    {c.instructor.role[language] || c.instructor.role.fr}
                  </p>
                  <p className="text-xs text-[#525E58] leading-relaxed pt-1">
                    {c.instructor.experience[language] || c.instructor.experience.fr}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CTA Band */}
        <section className="bg-[#103B30] text-[#F6F4ED] p-8 sm:p-14 border border-[#B99A53]/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-3xl font-medium font-display text-[#F6F4ED]">
              Prêt à transformer votre passion en carrière d&apos;avenir ?
            </h3>
            <p className="text-xs sm:text-sm text-[#F6F4ED]/80 leading-relaxed">
              Les inscriptions pour les prochaines promotions sont ouvertes. Places limitées par atelier pour garantir un encadrement individuel.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={onOpenRegistration}
              className="px-7 py-3.5 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] font-semibold text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              {t('registerNow')}
            </button>
            <button
              type="button"
              onClick={() => {
                onNavigate('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-7 py-3.5 border border-[#F6F4ED]/35 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] font-semibold text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              {t('navContact')}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
