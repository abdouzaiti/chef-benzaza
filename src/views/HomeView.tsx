import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Course } from '../types';
import { PastryWaveSeam, PastryWaveSweep } from '../components/PastryWaveOverlay';
import { CoiffureStrandSweep } from '../components/CoiffureAnimationOverlay';
import { OvenDoorSweep } from '../components/OvenDoorOverlay';
import { PizzaSpinSweep } from '../components/PizzaAnimationOverlay';
import { FormationStickFigure } from '../components/FormationStickFigure';
import { StickFigureGuide } from '../components/StickFigureGuide';
import { RegisterSpiderJumpStick } from '../components/RegisterSpiderJumpStick';
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  Clock,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: string) => void;
  onOpenRegistration: (courseId?: string) => void;
  onOpenBooking: (serviceId?: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenRegistration,
  onOpenBooking,
}) => {
  const {
    courses,
    products,
    gallery,
    testimonials,
    t,
    language,
    isRtl,
    addToCart,
    settings,
  } = useApp();

  const [selectedDiscipline, setSelectedDiscipline] = useState<string>('all');
  const [workshopIndex, setWorkshopIndex] = useState<number>(0);
  const [activeFormationIndex, setActiveFormationIndex] = useState<number>(0);
  const [prevCourse, setPrevCourse] = useState<Course | null>(null);
  const [turnKey, setTurnKey] = useState<number>(0);
  const [typedProgress, setTypedProgress] = useState<number>(9999);
  const [spiderPhase, setSpiderPhase] = useState<'idle' | 'performing' | 'landed'>('idle');
  const formationsStageRef = useRef<HTMLDivElement>(null);
  const formationsPortraitRef = useRef<HTMLDivElement>(null);
  const registerStickSlotRef = useRef<HTMLDivElement>(null);

  const disciplines = [
    { id: 'all', label: t('all') },
    { id: 'pastry', label: t('courseCategory_pastry') },
    { id: 'culinary', label: t('courseCategory_culinary') },
    { id: 'pizza', label: t('courseCategory_pizza') },
    { id: 'hairdressing', label: t('courseCategory_hairdressing') },
    { id: 'barber', label: t('courseCategory_barber') },
  ];

  const workshops = [
    {
      kicker: language === 'ar' ? 'الحياة داخل الأكاديمية · 01' : 'VIE À L’ACADÉMIE · 01',
      titleStart: language === 'ar' ? 'التكوين التطبيقي في' : 'La maîtrise pratique en',
      titleHighlight: language === 'ar' ? 'مطبخ الطهي الاحترافي' : 'cuisine professionnelle',
      subtitle:
        language === 'ar'
          ? 'ورشات مجهزة بأحدث معدات الطهي الفندقي لتطبيق المهارات الواقعية يومياً.'
          : 'Des postes individuels équipés aux normes de la haute restauration.',
      description:
        language === 'ar'
          ? 'يعمل المتربصون داخل مطبخ بيداغوجي متكامل على التقطيع الدقيق، تحضير الصلصات واللحوم وتنسيق الأطباق بإشراف مباشر من أساتذة الطبخ.'
          : 'Nos apprenants travaillent sur des postes en inox dédiés au taillage de précision, aux cuissons maîtrisées, aux jus réduits et au dressage gastronomique sous la supervision de nos chefs.',
      image: '/src/assets/images/hero_chef_kitchen_1794418831073.jpg',
      alt: 'Laboratoire Culinaire Principal École Chef Benzaza',
    },
    {
      kicker: language === 'ar' ? 'الحياة داخل الأكاديمية · 02' : 'VIE À L’ACADÉMIE · 02',
      titleStart: language === 'ar' ? 'إتقان' : 'L’art de la',
      titleHighlight: language === 'ar' ? 'الحلويات والشوكولاتة الفاخرة' : 'haute pâtisserie',
      subtitle:
        language === 'ar'
          ? 'مخبر متكامل للحلويات العصرية والتقليدية والعمل على الشوكولاتة.'
          : 'Plans en marbre, tempéreuses à chocolat et fours rotatifs.',
      description:
        language === 'ar'
          ? 'من الحلويات الجزائرية الأصيلة إلى الكعك العصري والطلاء اللامع، يكتسب المتربصون دقة الوزن والتخمير والتزيين.'
          : 'Des gâteaux traditionnels algériens aux entremets modernes et viennoiseries pur beurre, chaque geste est répété jusqu’à la maîtrise parfaite.',
      image: '/src/assets/images/pastry_luxury_entremet_1794418831448.jpg',
      alt: 'Laboratoire de Pâtisserie Chef Benzaza',
    },
    {
      kicker: language === 'ar' ? 'الحياة داخل الأكاديمية · 03' : 'VIE À L’ACADÉMIE · 03',
      titleStart: language === 'ar' ? 'فن' : 'L’authenticité du',
      titleHighlight: language === 'ar' ? 'البيتزا الإيطالية على الحطب' : 'four napolitain',
      subtitle:
        language === 'ar'
          ? 'التخمير البطيء للعجينة والخبز السريع في درجة حرارة عالية.'
          : 'Maturation lente 72h et cuisson éclair à haute température.',
      description:
        language === 'ar'
          ? 'يتعلم المتربصون أسرار تحضير البيغا والفتح اليدوي الإيطالي والتحكم في أفران الحطب لتحقيق عجينة خفيفة ومقرمشة.'
          : 'Apprentissage des pré-ferments Biga et Poolish, étalage manuel traditionnel et conduite de cuisson sur sole réfractaire.',
      image: '/src/assets/images/pizza_artisanale_woodfire_1794418833765.jpg',
      alt: 'Atelier Pizzaiolo Four à Bois',
    },
    {
      kicker: language === 'ar' ? 'الحياة داخل الأكاديمية · 04' : 'VIE À L’ACADÉMIE · 04',
      titleStart: language === 'ar' ? 'ورشات' : 'Un laboratoire',
      titleHighlight: language === 'ar' ? 'الإعلام الآلي والتقنيات' : 'numérique appliqué',
      subtitle:
        language === 'ar'
          ? 'تكوين تطبيقي في تسيير المشاريع والمهارات المكتبية والرقمية.'
          : 'Postes informatiques dédiés à la gestion et aux outils digitaux.',
      description:
        language === 'ar'
          ? 'بالإضافة إلى المهن الحرفية، توفر الأكاديمية فضاءً مجهزاً لتعليم المهارات الرقمية وإدارة المشاريع المصغرة لخريجينا.'
          : 'Un espace équipé pour accompagner nos futurs chefs et artisans dans la maîtrise des outils numériques et la gestion de leur future entreprise.',
      image: '/src/assets/images/informatique_lab_modern_1794418834066.jpg',
      alt: 'Laboratoire Informatique École Chef Benzaza',
    },
  ];

  const activeWorkshop = workshops[workshopIndex] || workshops[0];

  const filteredCourses =
    selectedDiscipline === 'all'
      ? courses
      : courses.filter((c) => c.category === selectedDiscipline);

  const safeFormationIndex =
    filteredCourses.length > 0
      ? Math.min(activeFormationIndex, filteredCourses.length - 1)
      : 0;
  const activeCourse = filteredCourses[safeFormationIndex];
  const isPastryFormation = Boolean(
    activeCourse &&
      (activeCourse.id === 'course-patisserie' ||
        activeCourse.id === 'course-gateau-traditionnel' ||
        activeCourse.category === 'pastry')
  );
  const isCoiffureFormation = Boolean(
    activeCourse &&
      (activeCourse.id === 'course-coiffure-femme' ||
        activeCourse.id === 'course-coiffure-homme' ||
        activeCourse.category === 'hairdressing' ||
        activeCourse.category === 'barber')
  );
  const isCulinaryFormation = Boolean(
    activeCourse &&
      (activeCourse.id === 'course-cuisine-traditionnelle' ||
        activeCourse.id === 'course-cuisine-restauration' ||
        activeCourse.category === 'culinary')
  );
  const isPizzaFormation = Boolean(
    activeCourse &&
      (activeCourse.id === 'course-pizza' || activeCourse.category === 'pizza')
  );

  const triggerFormationChange = useCallback(
    (nextIndex: number) => {
      if (filteredCourses.length <= 1 && nextIndex === safeFormationIndex) return;
      setPrevCourse(activeCourse || null);
      setActiveFormationIndex(nextIndex);
      setTurnKey((k) => k + 1);
    },
    [activeCourse, filteredCourses.length, safeFormationIndex]
  );

  const handlePrevFormation = useCallback(() => {
    if (filteredCourses.length <= 1) return;
    triggerFormationChange(
      (safeFormationIndex - 1 + filteredCourses.length) % filteredCourses.length
    );
  }, [filteredCourses.length, safeFormationIndex, triggerFormationChange]);

  const handleNextFormation = useCallback(() => {
    if (filteredCourses.length <= 1) return;
    triggerFormationChange((safeFormationIndex + 1) % filteredCourses.length);
  }, [filteredCourses.length, safeFormationIndex, triggerFormationChange]);

  // Auto-scroll from formateur to formateur every 5s with page-turn cadence
  useEffect(() => {
    if (filteredCourses.length <= 1) return;
    const timer = window.setTimeout(() => {
      handleNextFormation();
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [filteredCourses.length, safeFormationIndex, turnKey, handleNextFormation]);

  // Clear outgoing portrait after top-right to bottom-left page peel completes
  useEffect(() => {
    if (!prevCourse) return;
    const timer = window.setTimeout(() => {
      setPrevCourse(null);
    }, 950);
    return () => window.clearTimeout(timer);
  }, [prevCourse, turnKey]);

  const activeTitleText = activeCourse
    ? activeCourse.title[language] || activeCourse.title.fr
    : '';
  const activeInstructorText = activeCourse ? activeCourse.instructor.name : '';
  const activeDescText = activeCourse
    ? activeCourse.shortDesc[language] || activeCourse.shortDesc.fr
    : '';

  // Live "writing now" animation when turning to a new formation/formateur
  useEffect(() => {
    if (!activeCourse) return;
    if (turnKey === 0) {
      setTypedProgress(9999);
      return;
    }

    const totalChars =
      activeTitleText.length + activeInstructorText.length + activeDescText.length;

    setTypedProgress(0);
    const interval = window.setInterval(() => {
      setTypedProgress((prev) => {
        if (prev >= totalChars) {
          window.clearInterval(interval);
          return totalChars;
        }
        // Write title and instructor crisply char-by-char, then flow description smoothly
        const step = prev < activeTitleText.length + activeInstructorText.length ? 1 : 2;
        return Math.min(totalChars, prev + step);
      });
    }, 20);

    return () => window.clearInterval(interval);
  }, [
    activeCourse?.id,
    language,
    turnKey,
    activeTitleText.length,
    activeInstructorText.length,
    activeDescText.length,
  ]);

  // Launch the Spider-Man stick sequence once #home-formations-section scrolls into view
  useEffect(() => {
    if (spiderPhase !== 'idle') return;
    const stageEl = formationsStageRef.current;
    if (!stageEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSpiderPhase('landed');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSpiderPhase('performing');
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(stageEl);
    return () => observer.disconnect();
  }, [spiderPhase]);

  const typedTitle = activeTitleText.slice(0, Math.min(typedProgress, activeTitleText.length));
  const afterTitle = Math.max(0, typedProgress - activeTitleText.length);
  const typedInstructor = activeInstructorText.slice(
    0,
    Math.min(afterTitle, activeInstructorText.length)
  );
  const afterInstructor = Math.max(0, afterTitle - activeInstructorText.length);
  const typedDesc = activeDescText.slice(0, Math.min(afterInstructor, activeDescText.length));

  const isWritingTitle = typedProgress < activeTitleText.length;
  const isWritingInstructor =
    !isWritingTitle && afterTitle < activeInstructorText.length;
  const isWritingDesc =
    !isWritingTitle && !isWritingInstructor && afterInstructor < activeDescText.length;

  const popularProducts = products.filter((p) => p.isPopular).slice(0, 3);
  const featuredGallery = gallery.slice(0, 6);

  return (
    <div className="bg-[#FFFFFF] text-[#10241E]">
      {/* =====================================================================
          01. HERO — Full-bleed Authentic Academy Photography
          ===================================================================== */}
      <section
        id="home-hero-section"
        className="relative min-h-[92svh] sm:min-h-[100svh] flex items-end sm:items-center bg-[#103B30] text-[#F6F4ED] overflow-hidden"
      >
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/accueil.JPG.jpeg"
            alt="Chef Benzaza dans les ateliers culinaires à Mostaganem"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[72%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A261E]/95 via-[#103B30]/78 via-50% to-[#103B30]/20 rtl:bg-gradient-to-l" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A261E]/90 via-transparent to-[#0A261E]/55" />
        </div>

        <div className="relative z-10 max-w-[1240px] mx-auto w-full px-5 sm:px-8 pt-28 pb-16 sm:py-32">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B99A53]">
              <span className="w-8 h-[1px] bg-[#B99A53]" aria-hidden="true" />
              <span>
                {language === 'ar'
                  ? 'مستغانم، الجزائر · معتمد من طرف الدولة'
                  : "Mostaganem, Algérie · Agréé par l'État"}
              </span>
            </div>

            <h1 className="text-[2.45rem] sm:text-5xl lg:text-[4rem] font-medium text-[#F6F4ED] leading-[1.06] font-display text-balance">
              {language === 'ar' ? (
                <>
                  التميز المهني في{' '}
                  <span className="italic text-[#B99A53]">فنون الطهي</span> والمهن التطبيقية.
                </>
              ) : (
                <>
                  L&apos;excellence par la{' '}
                  <span className="italic text-[#B99A53]">formation culinaire</span> &amp;
                  professionnelle.
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#F6F4ED]/85 font-normal leading-relaxed max-w-xl">
              {t('heroSubtitle')}
            </p>

            <div className="pt-2 space-y-1.5">
              <StickFigureGuide
                variant="click-here"
                surface="dark"
                pointDirection="down"
                compact
                labelFr="Allez, à vous !"
                labelAr="هيّا، تفضّل!"
                className="-mb-1.5"
              />
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-7 py-3.5 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] text-xs font-semibold uppercase tracking-[0.16em] transition-colors text-center cursor-pointer"
                >
                  {t('registerNow')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('home-formations-section');
                    if (el) {
                      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
                      window.scrollTo({ top: y, behavior: 'smooth' });
                    }
                  }}
                  className="px-7 py-3.5 border border-[#F6F4ED]/40 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] text-xs font-semibold uppercase tracking-[0.16em] transition-colors text-center cursor-pointer"
                >
                  {t('discoverCourses')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          02. OUR WORKSHOPS — Overlapping Photo Across Forest Green Split Block
          (Inspired by Culinary Institute of America editorial color-block)
          ===================================================================== */}
      <section className="py-16 sm:py-24 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-8">
          {/* Interactive Overlapping Split Canvas */}
          <div className="relative">
            {/* Forest Green architectural backdrop occupying right 68% on desktop */}
            <div className="hidden lg:block absolute top-0 bottom-0 right-0 rtl:right-auto rtl:left-0 w-[68%] bg-[#103B30]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center">
              {/* Left Photograph — breaks across the boundary into the Forest Green panel */}
              <div className="lg:col-span-6 lg:py-12">
                <div className="aspect-[4/3] overflow-hidden bg-[#ECE8DB] border border-[#103B30]/15 shadow-sm">
                  <img
                    src={activeWorkshop.image}
                    alt={activeWorkshop.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                </div>
              </div>

              {/* Right Forest Green Editorial Narrative */}
              <div className="lg:col-span-6 bg-[#103B30] text-[#F6F4ED] p-8 sm:p-12 lg:p-14 lg:pl-16 rtl:lg:pl-14 rtl:lg:pr-16 space-y-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A53]">
                  {activeWorkshop.kicker}
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium font-display text-[#F6F4ED] leading-[1.12]">
                  {activeWorkshop.titleStart}{' '}
                  <span className="border-b-2 border-dotted border-[#B99A53] pb-1 text-[#F6F4ED]">
                    {activeWorkshop.titleHighlight}
                  </span>
                </h2>

                <p className="text-sm font-semibold text-[#F6F4ED] leading-relaxed">
                  {activeWorkshop.subtitle}
                </p>

                <p className="text-xs sm:text-sm text-[#F6F4ED]/80 leading-relaxed">
                  {activeWorkshop.description}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('courses');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] text-xs font-semibold uppercase tracking-[0.14em] rounded-full transition-colors cursor-pointer"
                  >
                    {language === 'ar' ? 'استكشاف الورشات' : 'Explorer les ateliers'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3 border border-[#B99A53] text-[#F6F4ED] hover:bg-[#B99A53] hover:text-[#0A261E] text-xs font-semibold uppercase tracking-[0.14em] rounded-full transition-colors cursor-pointer"
                  >
                    {language === 'ar' ? 'زيارة المدرسة' : 'Visiter l’école'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Circular Stepper Controls below the split block (mirroring CIA pattern) */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() =>
                setWorkshopIndex((prev) => (prev - 1 + workshops.length) % workshops.length)
              }
              aria-label="Atelier précédent"
              className="w-10 h-10 rounded-full bg-[#B99A53] hover:bg-[#103B30] text-[#0A261E] hover:text-[#F6F4ED] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>

            <span className="text-xs font-mono tabular-nums text-[#525E58] px-3">
              0{workshopIndex + 1} / 0{workshops.length}
            </span>

            <button
              type="button"
              onClick={() => setWorkshopIndex((prev) => (prev + 1) % workshops.length)}
              aria-label="Atelier suivant"
              className="w-10 h-10 rounded-full bg-[#B99A53] hover:bg-[#103B30] text-[#0A261E] hover:text-[#F6F4ED] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className={`w-5 h-5 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Boutique Artisanale Strip */}
          {popularProducts.length > 0 && (
            <div className="pt-12 border-t border-[#103B30]/12 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132] block mb-1.5">
                    {language === 'ar' ? 'منتجات الورشات' : 'La Boutique de l’École'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#103B30] font-display">
                    {t('popularProductsTitle')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('store');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#103B30] hover:text-[#8E7132] transition-colors cursor-pointer"
                >
                  <span>{language === 'ar' ? 'زيارة المتجر' : 'Accéder à la boutique'}</span>
                  <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
                {popularProducts.map((product) => {
                  const isSweet =
                    product.category === 'pastry' || product.category === 'bakery';
                  const isPizza = product.category === 'pizza';

                  return (
                    <div
                      key={product.id}
                      className="group relative bg-[#FFFFFF] border border-[#103B30]/20 rounded-t-[170px] rounded-b-[28px] p-3 transition-all duration-300 hover:border-[#B99A53] flex flex-col justify-between"
                    >
                      {/* Inner fine-drawn architectural double-line frame */}
                      <div className="border border-[#B99A53]/45 rounded-t-[158px] rounded-b-[20px] p-3 sm:p-4 flex-1 flex flex-col justify-between bg-[#F6F4ED]/35">
                        <div>
                          {/* Arched Portrait Frame */}
                          <div className="aspect-[4/3.6] rounded-t-[146px] rounded-b-lg bg-[#ECE8DB] overflow-hidden border border-[#103B30]/12">
                            <img
                              src={product.image}
                              alt={product.name[language] || product.name.fr}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                          </div>

                          {/* Drawn Line Divider + Bespoke Sweet / Culinary Line-Art Motif */}
                          <div className="flex items-center justify-center gap-3 pt-4 pb-2">
                            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B99A53]/65" />
                            <span
                              aria-hidden="true"
                              className="w-9 h-9 rounded-full border border-[#B99A53]/55 bg-[#FFFFFF] flex items-center justify-center text-[#103B30] shadow-xs"
                            >
                              {isSweet ? (
                                /* Fine-line Pâtisserie Entremet / Sweet Tartlet Drawing */
                                <svg
                                  viewBox="0 0 28 28"
                                  fill="none"
                                  className="w-5 h-5"
                                >
                                  <path
                                    d="M6.5 16.5H21.5L19.8 22.2C19.5 23 18.8 23.5 18 23.5H10C9.2 23.5 8.5 23 8.2 22.2L6.5 16.5Z"
                                    stroke="#103B30"
                                    strokeWidth="1.3"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M6.2 16.5C5.4 14.3 7.1 12.2 9.4 12.4C10.2 10.1 12.9 9 15 10.1C16.8 8.9 19.6 9.8 20.4 12.1C22.4 12.2 23.3 14.4 21.8 16.5"
                                    stroke="#B99A53"
                                    strokeWidth="1.35"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <circle
                                    cx="14"
                                    cy="7"
                                    r="2"
                                    stroke="#103B30"
                                    strokeWidth="1.3"
                                  />
                                  <path
                                    d="M14 5C14.7 3.8 16 3.2 17 3.5"
                                    stroke="#B99A53"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M10.5 19.2V21M14 19.2V21M17.5 19.2V21"
                                    stroke="#B99A53"
                                    strokeWidth="1.15"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              ) : isPizza ? (
                                /* Fine-line Artisan Wood-Fired Pizza Drawing */
                                <svg
                                  viewBox="0 0 28 28"
                                  fill="none"
                                  className="w-5 h-5"
                                >
                                  <path
                                    d="M14 4.5L23 20.5C17.4 23.2 10.6 23.2 5 20.5L14 4.5Z"
                                    stroke="#103B30"
                                    strokeWidth="1.3"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M6.8 17.5C11.4 19.6 16.6 19.6 21.2 17.5"
                                    stroke="#B99A53"
                                    strokeWidth="1.35"
                                    strokeLinecap="round"
                                  />
                                  <circle
                                    cx="14"
                                    cy="11.5"
                                    r="1.3"
                                    stroke="#B99A53"
                                    strokeWidth="1.2"
                                  />
                                  <circle
                                    cx="11.5"
                                    cy="15.2"
                                    r="1.2"
                                    stroke="#103B30"
                                    strokeWidth="1.2"
                                  />
                                  <circle
                                    cx="16.4"
                                    cy="15.2"
                                    r="1.2"
                                    stroke="#103B30"
                                    strokeWidth="1.2"
                                  />
                                </svg>
                              ) : (
                                /* Fine-line Gastronomie Cloche Drawing */
                                <svg
                                  viewBox="0 0 28 28"
                                  fill="none"
                                  className="w-5 h-5"
                                >
                                  <path
                                    d="M6 18.5C6 13.5 9.6 9.5 14 9.5C18.4 9.5 22 13.5 22 18.5"
                                    stroke="#103B30"
                                    strokeWidth="1.3"
                                    strokeLinecap="round"
                                  />
                                  <path
                                    d="M4.5 18.5H23.5M7 21.5H21"
                                    stroke="#B99A53"
                                    strokeWidth="1.35"
                                    strokeLinecap="round"
                                  />
                                  <circle
                                    cx="14"
                                    cy="7.5"
                                    r="1.5"
                                    stroke="#B99A53"
                                    strokeWidth="1.3"
                                  />
                                </svg>
                              )}
                            </span>
                            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B99A53]/65" />
                          </div>

                          {/* Centered Editorial Product Info */}
                          <div className="px-2 pb-4 text-center space-y-2">
                            <h4 className="text-xl font-medium text-[#103B30] font-display leading-snug">
                              {product.name[language] || product.name.fr}
                            </h4>
                            <p className="text-xs text-[#525E58] line-clamp-2 leading-relaxed">
                              {product.description[language] || product.description.fr}
                            </p>
                          </div>
                        </div>

                        {/* Sculpted Bottom Action Bar */}
                        <div className="pt-3 border-t border-[#103B30]/12 flex items-center justify-between gap-2 px-1">
                          <span className="text-sm font-semibold tabular-nums text-[#103B30]">
                            {product.priceDZD} {t('dzd')}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(product, 1)}
                            disabled={product.stock <= 0}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#103B30] hover:bg-[#B99A53] text-[#F6F4ED] hover:text-[#0A261E] text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer disabled:opacity-40"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span>{t('addToCart')}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          03. TRAINING PROGRAMS — Structured Discipline Filter & Course Grid
          ===================================================================== */}
      <section
        id="home-formations-section"
        className="py-16 sm:py-24 overflow-hidden"
      >
        {/* Top Editorial Bar & Horizontal Discipline Navigation */}
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="space-y-6 pb-6 border-b border-[#103B30]/15">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#8E7132]">
                  {language === 'ar' ? '03 · البرامج التكوينية' : '03 · Cursus & Diplômes'}
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-[#103B30] font-display leading-tight">
                  {t('featuredCoursesTitle')}
                </h2>
                <p className="text-sm text-[#525E58] max-w-xl leading-relaxed">
                  {t('featuredCoursesSubtitle')}
                </p>
              </div>

              <div className="lg:col-span-5 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('courses');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#103B30] text-[#103B30] hover:bg-[#103B30] hover:text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  <span>{language === 'ar' ? 'عرض جميع البرامج' : 'Catalogue complet'}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                </button>
              </div>
            </div>

            {/* Minimalist Editorial Underline Tabs */}
            <div className="flex items-center gap-6 overflow-x-auto scrollbar-none pt-1">
              {disciplines.map((cat) => {
                const active = selectedDiscipline === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setPrevCourse(activeCourse || null);
                      setSelectedDiscipline(cat.id);
                      setActiveFormationIndex(0);
                      setTurnKey((k) => k + 1);
                    }}
                    className={`pb-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                      active
                        ? 'text-[#103B30] border-[#B99A53]'
                        : 'text-[#525E58] border-transparent hover:text-[#103B30]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Featured Formation: Full-bleed Left #103B30 Panel + Breaking Portrait */}
        {activeCourse && (
          <div className="relative w-full mt-10 sm:mt-12">
            {/* Forest Green architectural panel starting flush from the left edge of the screen */}
            <div className="hidden lg:block absolute top-0 bottom-0 left-0 rtl:left-auto rtl:right-0 w-[calc(50%+210px)] xl:w-[calc(50%+240px)] bg-[#103B30]" />

            <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8">
              <div
                ref={formationsStageRef}
                className="relative grid grid-cols-1 lg:grid-cols-12 items-center"
              >
                {spiderPhase === 'performing' && (
                  <RegisterSpiderJumpStick
                    stageRef={formationsStageRef}
                    portraitRef={formationsPortraitRef}
                    buttonSlotRef={registerStickSlotRef}
                    isRtl={isRtl}
                    onLanded={() => setSpiderPhase('landed')}
                  />
                )}
                {/* Left Forest Green Narrative Block (with bare navigation signs & live writing) */}
                <div className="lg:col-span-6 order-2 lg:order-1 -mx-5 sm:-mx-8 lg:mx-0 bg-[#103B30] lg:bg-transparent text-[#F6F4ED] px-6 sm:px-10 py-10 sm:py-12 lg:py-14 lg:pl-0 lg:pr-14 rtl:lg:pr-0 rtl:lg:pl-14">
                  <div
                    key={`sheet-${activeCourse.id}-${turnKey}`}
                    className={`space-y-5 ${
                      turnKey > 0
                        ? isPastryFormation ||
                          isCoiffureFormation ||
                          isCulinaryFormation ||
                          isPizzaFormation
                          ? 'animate-wave-panel-glide'
                          : 'animate-page-turn-sheet'
                        : ''
                    }`}
                  >
                    {/* Header row inside green page: category kicker + clean two-sign triggers */}
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#F6F4ED]/12">
                      <div className="flex flex-wrap items-center gap-x-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B99A53]">
                        <span>{t(`courseCategory_${activeCourse.category}` as any)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeCourse.duration[language] || activeCourse.duration.fr}</span>
                      </div>

                      {filteredCourses.length > 1 && (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={handlePrevFormation}
                            aria-label={
                              language === 'ar' ? 'التكوين السابق' : 'Formation précédente'
                            }
                            className="p-1 text-[#F6F4ED]/75 hover:text-[#B99A53] transition-colors cursor-pointer"
                          >
                            <ChevronLeft
                              className={`w-5 h-5 stroke-[1.6] ${isRtl ? 'rotate-180' : ''}`}
                            />
                          </button>

                          <span className="text-[11px] font-mono tabular-nums text-[#F6F4ED]/55 px-1">
                            {String(safeFormationIndex + 1).padStart(2, '0')}/
                            {String(filteredCourses.length).padStart(2, '0')}
                          </span>

                          <button
                            type="button"
                            onClick={handleNextFormation}
                            aria-label={
                              language === 'ar' ? 'التكوين التالي' : 'Formation suivante'
                            }
                            className="p-1 text-[#F6F4ED]/75 hover:text-[#B99A53] transition-colors cursor-pointer"
                          >
                            <ChevronRight
                              className={`w-5 h-5 stroke-[1.6] ${isRtl ? 'rotate-180' : ''}`}
                            />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Title with live typewriter effect & height-stable placeholder */}
                    <h3 className="relative text-3xl sm:text-4xl lg:text-[2.6rem] font-medium font-display text-[#F6F4ED] leading-[1.14]">
                      <span
                        aria-hidden="true"
                        className="invisible select-none pointer-events-none border-b-2 border-dotted border-transparent pb-1 inline"
                      >
                        {activeTitleText}
                      </span>
                      <span className="absolute inset-0">
                        <span className="border-b-2 border-dotted border-[#B99A53] pb-1">
                          {typedTitle}
                          {isWritingTitle && (
                            <span className="inline-block w-[2px] h-[0.85em] bg-[#B99A53] align-middle ml-1 rtl:ml-0 rtl:mr-1 animate-writing-caret" />
                          )}
                        </span>
                      </span>
                    </h3>

                    {/* Instructor attribution with live writing */}
                    <div className="space-y-1">
                      <p className="relative text-sm font-semibold text-[#F6F4ED]">
                        <span
                          aria-hidden="true"
                          className="invisible select-none pointer-events-none"
                        >
                          {activeInstructorText}
                        </span>
                        <span className="absolute inset-0">
                          {typedInstructor}
                          {isWritingInstructor && (
                            <span className="inline-block w-[2px] h-[0.9em] bg-[#B99A53] align-middle ml-1 rtl:ml-0 rtl:mr-1 animate-writing-caret" />
                          )}
                        </span>
                      </p>
                      <p className="text-xs text-[#B99A53]">
                        {activeCourse.instructor.role[language] || activeCourse.instructor.role.fr}
                      </p>
                    </div>

                    {/* Description with live writing */}
                    <p className="relative text-xs sm:text-sm text-[#F6F4ED]/85 leading-relaxed">
                      <span
                        aria-hidden="true"
                        className="invisible select-none pointer-events-none block"
                      >
                        {activeDescText}
                      </span>
                      <span className="absolute inset-0">
                        {typedDesc}
                        {isWritingDesc && (
                          <span className="inline-block w-[2px] h-[0.9em] bg-[#B99A53] align-middle ml-1 rtl:ml-0 rtl:mr-1 animate-writing-caret" />
                        )}
                      </span>
                    </p>

                    {(activeCourse.objectives[language]?.[0] || activeCourse.objectives.fr?.[0]) && (
                      <div className="pt-2 border-t border-[#F6F4ED]/15 flex items-baseline justify-between gap-4 text-xs">
                        <span className="text-[#F6F4ED]/75 line-clamp-1">
                          {activeCourse.objectives[language]?.[0] || activeCourse.objectives.fr?.[0]}
                        </span>
                        <span className="text-base font-semibold tabular-nums text-[#B99A53] shrink-0">
                          {activeCourse.priceDZD.toLocaleString()} {t('dzd')}
                        </span>
                      </div>
                    )}

                    <div className="pt-1 space-y-1">
                      <div
                        ref={registerStickSlotRef}
                        className={`inline-block -mb-1.5 transition-opacity duration-150 ${
                          spiderPhase === 'landed' ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        <StickFigureGuide
                          variant="click-here"
                          surface="dark"
                          pointDirection="down"
                          compact
                          startAt="comeon"
                          labelFr="Allez, inscrivez-vous !"
                          labelAr="هيّا، سجّل الآن!"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenRegistration(activeCourse.id)}
                          className="px-6 py-3 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] text-xs font-semibold uppercase tracking-[0.14em] rounded-full transition-colors cursor-pointer"
                        >
                          {t('registerNow')}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            onNavigate('courses');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="px-6 py-3 border border-[#B99A53] text-[#F6F4ED] hover:bg-[#B99A53] hover:text-[#0A261E] text-xs font-semibold uppercase tracking-[0.14em] rounded-full transition-colors cursor-pointer"
                        >
                          {t('viewDetails')}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Portrait — pastry wave, coiffure scissor cut, or page peel */}
                <div className="lg:col-span-6 order-1 lg:order-2 relative pt-[86px] sm:pt-[98px] pb-4 lg:pt-[98px] lg:pb-10">
                  <div
                    ref={formationsPortraitRef}
                    className="aspect-[4/3.6] relative overflow-hidden bg-[#0A261E] rounded-tl-[64px] sm:rounded-tl-[88px] rounded-br-[64px] sm:rounded-br-[88px] rounded-tr-[20px] rounded-bl-[20px] rtl:rounded-tl-[20px] rtl:rounded-br-[20px] rtl:rounded-tr-[64px] rtl:sm:rounded-tr-[88px] rtl:rounded-bl-[64px] rtl:sm:rounded-bl-[88px] border-[3px] border-[#B99A53] ring-[6px] ring-[#0A261E]/90 shadow-[0_24px_50px_-12px_rgba(10,38,30,0.55)]"
                  >
                    {/* Inner couture gold hairline passe-partout & diamond corner accents */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[10px] sm:inset-[12px] z-[26] rounded-tl-[52px] sm:rounded-tl-[74px] rounded-br-[52px] sm:rounded-br-[74px] rounded-tr-[11px] rounded-bl-[11px] rtl:rounded-tl-[11px] rtl:rounded-br-[11px] rtl:rounded-tr-[52px] rtl:sm:rounded-tr-[74px] rtl:rounded-bl-[52px] rtl:sm:rounded-bl-[74px] border border-[#B99A53]/55 shadow-[inset_0_0_28px_rgba(10,38,30,0.28)]"
                    >
                      <span className="absolute top-2.5 right-2.5 rtl:right-auto rtl:left-2.5 w-2 h-2 rotate-45 bg-[#B99A53] shadow-[0_0_8px_rgba(185,154,83,0.75)]" />
                      <span className="absolute bottom-2.5 left-2.5 rtl:left-auto rtl:right-2.5 w-2 h-2 rotate-45 bg-[#B99A53] shadow-[0_0_8px_rgba(185,154,83,0.75)]" />
                    </div>

                    {/* Ambient seam extending the #103B30 panel on desktop */}
                    {isPastryFormation && (
                      <PastryWaveSeam
                        side="right"
                        className="hidden lg:block absolute -top-5 -bottom-5 -left-[2px] rtl:left-auto rtl:-right-[2px] rtl:-scale-x-100 h-[calc(100%+2.5rem)] w-[52px] z-[25]"
                      />
                    )}

                    {/* Next / Active portrait resting underneath */}
                    {activeCourse.image ? (
                      <img
                        key={`in-${activeCourse.id}-${turnKey}`}
                        src={activeCourse.image}
                        alt={activeCourse.title[language] || activeCourse.title.fr}
                        referrerPolicy="no-referrer"
                        className={`absolute inset-0 w-full h-full object-cover object-top z-10 ${
                          turnKey > 0 && prevCourse && prevCourse.id !== activeCourse.id
                            ? isCulinaryFormation
                              ? 'animate-oven-next-in'
                              : isPastryFormation
                              ? 'animate-sitar-next-reveal'
                              : 'animate-page-under-reveal'
                            : turnKey > 0
                            ? 'animate-page-under-reveal'
                            : ''
                        }`}
                      />
                    ) : (
                      <div
                        key={`in-empty-${activeCourse.id}-${turnKey}`}
                        className={`absolute inset-0 z-10 bg-[#103B30] flex flex-col items-center justify-center p-8 text-center gap-4 ${
                          turnKey > 0 && prevCourse && prevCourse.id !== activeCourse.id
                            ? isCulinaryFormation
                              ? 'animate-oven-next-in'
                              : isPastryFormation
                              ? 'animate-sitar-next-reveal'
                              : 'animate-page-under-reveal'
                            : turnKey > 0
                            ? 'animate-page-under-reveal'
                            : ''
                        }`}
                      >
                        <img
                          src="/logo.png"
                          alt="École Chef Benzaza"
                          className="h-20 sm:h-24 w-auto object-contain opacity-90"
                        />
                        <div className="space-y-1">
                          <p className="text-xl sm:text-2xl font-display font-medium text-[#F6F4ED]">
                            {activeCourse.title[language] || activeCourse.title.fr}
                          </p>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#B99A53]">
                            {activeCourse.instructor.name}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Initial sweep reveal on load */}
                    {turnKey === 0 && isPastryFormation && (
                      <PastryWaveSweep
                        key={`wave-init-${activeCourse.id}`}
                        solidTrail
                      />
                    )}
                    {turnKey === 0 && isCoiffureFormation && (
                      <CoiffureStrandSweep
                        key={`coiffure-init-${activeCourse.id}`}
                        solidTrail
                      />
                    )}
                    {turnKey === 0 && isCulinaryFormation && (
                      <OvenDoorSweep
                        key={`oven-init-${activeCourse.id}`}
                        solidTrail
                      />
                    )}
                    {turnKey === 0 && isPizzaFormation && (
                      <PizzaSpinSweep
                        key={`pizza-init-${activeCourse.id}`}
                        solidTrail
                      />
                    )}

                    {/* Transition animation when switching formations */}
                    {prevCourse && prevCourse.id !== activeCourse.id && (
                      isPastryFormation ? (
                        <>
                          {prevCourse.image && (
                            <img
                              key={`wave-out-${prevCourse.id}-${turnKey}`}
                              src={prevCourse.image}
                              alt={prevCourse.title[language] || prevCourse.title.fr}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover object-top z-20 pointer-events-none animate-sitar-prev-hide"
                            />
                          )}
                          <PastryWaveSweep key={`wave-sweep-${activeCourse.id}-${turnKey}`} />
                        </>
                      ) : isCoiffureFormation ? (
                        <>
                          {prevCourse.image && (
                            <img
                              key={`coiffure-out-${prevCourse.id}-${turnKey}`}
                              src={prevCourse.image}
                              alt={prevCourse.title[language] || prevCourse.title.fr}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover object-top z-20 pointer-events-none animate-coiffure-comb-out"
                            />
                          )}
                          <CoiffureStrandSweep
                            key={`coiffure-sweep-${activeCourse.id}-${turnKey}`}
                            solidTrail={!prevCourse.image}
                          />
                        </>
                      ) : isCulinaryFormation ? (
                        <>
                          {prevCourse.image && (
                            <img
                              key={`oven-out-${prevCourse.id}-${turnKey}`}
                              src={prevCourse.image}
                              alt={prevCourse.title[language] || prevCourse.title.fr}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover object-top z-20 pointer-events-none animate-oven-prev-out"
                            />
                          )}
                          <OvenDoorSweep
                            key={`oven-sweep-${activeCourse.id}-${turnKey}`}
                            solidTrail={!prevCourse.image}
                          />
                        </>
                      ) : isPizzaFormation ? (
                        <>
                          {prevCourse.image && (
                            <img
                              key={`pizza-out-${prevCourse.id}-${turnKey}`}
                              src={prevCourse.image}
                              alt={prevCourse.title[language] || prevCourse.title.fr}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover object-top z-20 pointer-events-none animate-pizza-wipe-out"
                            />
                          )}
                          <PizzaSpinSweep
                            key={`pizza-sweep-${activeCourse.id}-${turnKey}`}
                            solidTrail={!prevCourse.image}
                          />
                        </>
                      ) : (
                        <>
                          {prevCourse.image && (
                            <img
                              key={`out-${prevCourse.id}-${turnKey}`}
                              src={prevCourse.image}
                              alt={prevCourse.title[language] || prevCourse.title.fr}
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover object-top z-20 pointer-events-none animate-page-peel-out"
                            />
                          )}
                          <div
                            key={`curl-${prevCourse.id}-${turnKey}`}
                            aria-hidden="true"
                            className="absolute inset-0 z-30 pointer-events-none drop-shadow-[-10px_12px_14px_rgba(10,38,30,0.5)] rtl:drop-shadow-[10px_12px_14px_rgba(10,38,30,0.5)]"
                          >
                            <div className="w-full h-full animate-page-curl-flap" />
                          </div>
                        </>
                      )
                    )}
                  </div>

                  {/* Motion-animated craft stick figure standing at the top of each formation picture */}
                  <FormationStickFigure
                    courseId={activeCourse.id}
                    category={activeCourse.category}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* =====================================================================
          05. WHY CHEF BENZAZA — Forest Green Institutional Pillars
          ===================================================================== */}
      <section className="py-16 sm:py-24 bg-[#103B30] text-[#F6F4ED] border-b border-[#B99A53]/30">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B99A53]">
              {language === 'ar' ? '04 · لماذا مدرسة الشيف بن زازة' : '04 · Engagements'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#F6F4ED] font-display">
              {t('whyChooseTitle')}
            </h2>
            <p className="text-sm text-[#F6F4ED]/78 leading-relaxed">
              {t('whyChooseSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: '01', title: t('whyReason1Title'), desc: t('whyReason1Desc') },
              { num: '02', title: t('whyReason2Title'), desc: t('whyReason2Desc') },
              { num: '03', title: t('whyReason3Title'), desc: t('whyReason3Desc') },
              { num: '04', title: t('whyReason4Title'), desc: t('whyReason4Desc') },
            ].map((item) => (
              <div
                key={item.num}
                className="pt-6 border-t border-[#B99A53]/45 space-y-3"
              >
                <span className="text-2xl font-display italic text-[#B99A53] block">
                  {item.num}
                </span>
                <h3 className="text-xl font-medium text-[#F6F4ED] font-display">
                  {item.title}
                </h3>
                <p className="text-xs text-[#F6F4ED]/75 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          06. SALON & BARBER — Dual Portrait Triptych-Style Showcase
          ===================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
                {language === 'ar' ? '05 · صالون التطبيق التجميلي' : '05 · Salon & Barber'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#103B30] font-display leading-tight">
                {t('salonTitle')}
              </h2>
              <p className="text-sm text-[#525E58] leading-relaxed">
                {language === 'ar'
                  ? 'فضاء تطبيقي عصري للحلاقة الرجالية والنسائية بإشراف أساتذة مختصين في مستغانم، مفتوح للزبائن من السبت إلى الخميس.'
                  : 'Nos salons d’application homme et femme à Mostaganem accueillent le public du Samedi au Jeudi pour des prestations supervisées par nos maîtres formateurs.'}
              </p>

              <div className="pt-1 space-y-1">
                <StickFigureGuide
                  variant="click-here"
                  surface="light"
                  pointDirection="down"
                  compact
                  labelFr="Allez, réservez !"
                  labelAr="هيّا، احجز موعدك!"
                  className="-mb-1.5"
                />
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="px-6 py-3.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] transition-colors text-center cursor-pointer"
                  >
                    {t('bookAppointment')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('salon');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="px-6 py-3.5 border border-[#103B30]/35 hover:border-[#103B30] text-[#103B30] text-xs font-semibold uppercase tracking-[0.14em] transition-colors text-center cursor-pointer"
                  >
                    {language === 'ar' ? 'اكتشف الخدمات' : 'Découvrir nos prestations'}
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <div className="aspect-[3/4] overflow-hidden bg-[#ECE8DB] border border-[#103B30]/14">
                  <img
                    src="/src/assets/images/women_hair_salon_1794580429739.jpg"
                    alt="Atelier Coiffure Femme"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#525E58] block">
                  {t('salonCategory_women')}
                </span>
              </div>

              <div className="space-y-2">
                <div className="aspect-[3/4] overflow-hidden bg-[#ECE8DB] border border-[#103B30]/14">
                  <img
                    src="/src/assets/images/barber_coiffure_master_1794418834548.jpg"
                    alt="Atelier Barbier Homme"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#525E58] block">
                  {t('salonCategory_men')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. STUDENT ACHIEVEMENTS — Authentic Institutional Figures & Diplomas
          ===================================================================== */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
                {language === 'ar' ? '06 · نتائج وشهادات المتربصين' : '06 · Réussite & Certifications'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#103B30] font-display">
                {language === 'ar'
                  ? 'تكوين معتمد يفتح أبواب سوق العمل'
                  : 'Deux voies diplômantes reconnues'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#525E58] max-w-md">
              {language === 'ar'
                ? 'شهادة تكوين مهني معتمدة من الدولة (CFPA) أو دبلوم خاص من مدرسة الشيف بن زازة.'
                : 'Choisissez entre le Diplôme d’État CFPA via Takwin.dz et le Diplôme Professionnel privé de l’École Chef Benzaza.'}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#103B30]/14 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#103B30]/14 bg-[#FFFFFF]">
            {[
              { value: '+1 800', label: t('statsGraduates') },
              { value: '95%', label: t('statsPlacement') },
              { value: '6', label: t('statsDisciplines') },
              { value: '100%', label: t('statsCertification') },
            ].map((stat) => (
              <div key={stat.label} className="p-6 sm:p-8 space-y-1">
                <div className="text-3xl sm:text-4xl font-display font-medium text-[#103B30] tabular-nums">
                  {stat.value}
                </div>
                <div className="text-xs text-[#525E58] leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          08. STUDENT GALLERY — Structured Photography Grid
          ===================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
                {language === 'ar' ? '07 · معرض أعمال المتربصين' : '07 · Galerie Étudiants'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#103B30] font-display">
                {t('galleryTitle')}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                onNavigate('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#103B30] hover:text-[#8E7132] transition-colors cursor-pointer"
            >
              <span>{language === 'ar' ? 'عرض المعرض الكامل' : 'Voir toute la galerie'}</span>
              <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredGallery.map((item) => (
              <figure key={item.id} className="space-y-2.5 group">
                <div className="aspect-[4/3] overflow-hidden bg-[#ECE8DB] border border-[#103B30]/14">
                  <img
                    src={item.image}
                    alt={item.title[language] || item.title.fr}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="space-y-0.5">
                  <div className="text-sm font-medium text-[#103B30]">
                    {item.title[language] || item.title.fr}
                  </div>
                  {item.studentName && (
                    <div className="text-[11px] text-[#525E58]">{item.studentName}</div>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          09. TESTIMONIALS — Editorial Quote Grid
          ===================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              {language === 'ar' ? '08 · شهادات الخريجين' : '08 · Témoignages'}
            </div>
            <h2 className="text-3xl sm:text-4xl font-medium text-[#103B30] font-display">
              {t('testimonialsTitle')}
            </h2>
            <p className="text-sm text-[#525E58]">{t('testimonialsSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((test) => (
              <blockquote
                key={test.id}
                className="pt-6 border-t border-[#103B30]/20 flex flex-col justify-between space-y-6"
              >
                <p className="text-lg text-[#10241E] leading-relaxed font-display italic">
                  « {test.comment[language] || test.comment.fr} »
                </p>
                <footer className="space-y-0.5">
                  <div className="text-xs font-semibold text-[#103B30]">{test.name}</div>
                  <div className="text-[11px] text-[#8E7132]">
                    {test.course[language] || test.course.fr}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. VISIT US — Location, Hours, Clickable Phone & Direct Registration
          ===================================================================== */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
          <div className="bg-[#103B30] text-[#F6F4ED] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#B99A53]/30">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#B99A53]">
                {language === 'ar' ? '09 · زيارة مقر المدرسة' : '09 · Nous rendre visite'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-medium text-[#F6F4ED] font-display leading-tight">
                {language === 'ar'
                  ? 'زوروا مقر الأكاديمية في مستغانم'
                  : 'Venez visiter nos laboratoires à Mostaganem'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-3 border-t border-[#F6F4ED]/15 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#B99A53] uppercase tracking-[0.14em] text-[10px] font-semibold">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{t('address')}</span>
                  </div>
                  <p className="text-[#F6F4ED]/85 leading-relaxed">
                    {settings.address}, {settings.city}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#B99A53] uppercase tracking-[0.14em] text-[10px] font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{t('openingHoursTitle')}</span>
                  </div>
                  <p className="text-[#F6F4ED]/85 leading-relaxed">
                    {settings.openingHours[language] || settings.openingHours.fr}
                  </p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-[#B99A53] uppercase tracking-[0.14em] text-[10px] font-semibold">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{t('phone')}</span>
                  </div>
                  <div className="font-mono tabular-nums text-[#F6F4ED] space-y-0.5" dir="ltr">
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="block hover:text-[#B99A53] transition-colors"
                    >
                      {settings.phone}
                    </a>
                    <a
                      href={`tel:${settings.phoneSecondary.replace(/\s+/g, '')}`}
                      className="block hover:text-[#B99A53] transition-colors"
                    >
                      {settings.phoneSecondary}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <StickFigureGuide
                variant="click-here"
                surface="dark"
                pointDirection="down"
                compact
                labelFr="Allez, venez nous voir !"
                labelAr="هيّا، تفضّل بزيارتنا!"
                className="-mb-3 self-start"
              />
              <button
                type="button"
                onClick={() => {
                  onNavigate('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-3.5 px-6 bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] text-xs font-semibold uppercase tracking-[0.16em] transition-colors text-center cursor-pointer"
              >
                {language === 'ar' ? 'التسجيل والموقع الجغرافي' : 'Plan d’accès & Inscription'}
              </button>

              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-6 border border-[#F6F4ED]/35 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] text-xs font-semibold uppercase tracking-[0.16em] transition-colors text-center"
              >
                WhatsApp Officiel
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
