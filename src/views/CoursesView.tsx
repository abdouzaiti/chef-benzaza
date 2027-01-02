import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Course } from '../types';
import { PastryWaveSeam, PastryWaveSweep } from '../components/PastryWaveOverlay';
import { CoiffureStrandSweep } from '../components/CoiffureAnimationOverlay';
import { OvenDoorSweep } from '../components/OvenDoorOverlay';
import { PizzaSpinSweep } from '../components/PizzaAnimationOverlay';
import { FormationStickFigure } from '../components/FormationStickFigure';
import { StickFigureGuide } from '../components/StickFigureGuide';
import {
  Clock,
  GraduationCap,
  ArrowRight,
  Search,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface CoursesViewProps {
  onOpenRegistration: (courseId?: string) => void;
}

export const CoursesView: React.FC<CoursesViewProps> = ({ onOpenRegistration }) => {
  const { courses, t, language, isRtl } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [activeCourseId, setActiveCourseId] = useState<string>('');

  const sidebarRef = useRef<HTMLDivElement>(null);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const mobileTabsRef = useRef<HTMLDivElement>(null);

  const categories = [
    { id: 'all', label: t('all') },
    { id: 'pastry', label: t('courseCategory_pastry') },
    { id: 'pizza', label: t('courseCategory_pizza') },
    { id: 'culinary', label: t('courseCategory_culinary') },
    { id: 'barber', label: t('courseCategory_barber') },
    { id: 'hairdressing', label: t('courseCategory_hairdressing') },
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = activeCategory === 'all' || course.category === activeCategory;
    const titleText = (course.title[language] || course.title.fr).toLowerCase();
    const descText = (course.shortDesc[language] || course.shortDesc.fr).toLowerCase();
    const instructorText = (course.instructor.name || '').toLowerCase();
    const matchesSearch =
      titleText.includes(searchQuery.toLowerCase()) ||
      descText.includes(searchQuery.toLowerCase()) ||
      instructorText.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const activeCourseIndex = Math.max(
    0,
    filteredCourses.findIndex((c) => c.id === activeCourseId)
  );

  useEffect(() => {
    if (
      filteredCourses.length > 0 &&
      (!activeCourseId || !filteredCourses.some((c) => c.id === activeCourseId))
    ) {
      setActiveCourseId(filteredCourses[0].id);
    }
  }, [filteredCourses, activeCourseId]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let observer: IntersectionObserver | null = null;
    const mediaQuery = window.matchMedia('(max-width: 639px)');

    const setupObserver = () => {
      if (observer) observer.disconnect();
      const isMobile = mediaQuery.matches;

      const observerOptions: IntersectionObserverInit = isMobile
        ? {
            root: mobileCarouselRef.current,
            rootMargin: '0px -15% 0px -15%',
            threshold: 0.55,
          }
        : {
            root: null,
            rootMargin: '-15% 0px -55% 0px',
            threshold: 0.1,
          };

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-course-id');
            if (id) setActiveCourseId(id);
          }
        });
      }, observerOptions);

      const cards = document.querySelectorAll('[data-course-id]');
      cards.forEach((card) => observer?.observe(card));
    };

    setupObserver();
    mediaQuery.addEventListener('change', setupObserver);

    return () => {
      if (observer) observer.disconnect();
      mediaQuery.removeEventListener('change', setupObserver);
    };
  }, [filteredCourses]);

  useEffect(() => {
    if (!activeCourseId) return;
    if (sidebarRef.current && window.innerWidth >= 640) {
      const activeBtn = sidebarRef.current.querySelector(`#path-item-${activeCourseId}`);
      if (activeBtn) {
        activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }
    if (mobileTabsRef.current && window.innerWidth < 640) {
      const tabsEl = mobileTabsRef.current;
      const activeTab = tabsEl.querySelector(`#course-mobile-tab-${activeCourseId}`) as HTMLElement | null;
      if (activeTab) {
        const tabRect = activeTab.getBoundingClientRect();
        const tabsRect = tabsEl.getBoundingClientRect();
        const delta = tabRect.left - tabsRect.left - (tabsRect.width - tabRect.width) / 2;
        tabsEl.scrollBy({ left: delta, behavior: 'smooth' });
      }
    }
  }, [activeCourseId]);

  const handleSelectCoursePath = (id: string) => {
    setActiveCourseId(id);
    const targetEl = document.getElementById(`course-card-${id}`);
    if (!targetEl) return;

    if (window.innerWidth < 640 && mobileCarouselRef.current) {
      const carousel = mobileCarouselRef.current;
      const targetRect = targetEl.getBoundingClientRect();
      const carouselRect = carousel.getBoundingClientRect();
      const delta = targetRect.left - carouselRect.left - (carouselRect.width - targetRect.width) / 2;
      carousel.scrollBy({ left: delta, behavior: 'smooth' });
    } else {
      const yOffset = -96;
      const y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleStepMobileCourse = (direction: -1 | 1) => {
    if (filteredCourses.length === 0) return;
    const nextIndex = Math.min(filteredCourses.length - 1, Math.max(0, activeCourseIndex + direction));
    const nextCourse = filteredCourses[nextIndex];
    if (nextCourse) handleSelectCoursePath(nextCourse.id);
  };

  return (
    <div className="bg-[#F6F4ED] text-[#10241E] py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Editorial Page Header */}
        <header className="pb-8 border-b border-[#103B30]/14 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#8E7132]">
              {language === 'ar' ? 'الأكاديمية المهنية · مستغانم' : 'Programme Pédagogique · Mostaganem'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#103B30] font-display leading-[1.08]">
              {t('featuredCoursesTitle')}
            </h1>
            <p className="text-sm text-[#525E58] leading-relaxed">
              {t('featuredCoursesSubtitle')}
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2">
            <StickFigureGuide
              variant="click-here"
              surface="light"
              pointDirection="down"
              compact
              labelFr="Allez, découvrez !"
              labelAr="هيّا، اكتشف البرامج!"
            />
            <div className="text-xs text-[#525E58] tabular-nums">
              {filteredCourses.length}{' '}
              {language === 'ar' ? 'تكوينات متاحة' : 'formations disponibles'}
            </div>
          </div>
        </header>

        {/* Category Filters & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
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

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#525E58] absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'ابحث عن دورة أو أستاذ...'
                  : 'Rechercher formation ou formateur...'
              }
              className="w-full pl-10 pr-4 rtl:pl-4 rtl:pr-10 py-2.5 text-xs bg-[#FFFFFF] border border-[#103B30]/20 text-[#10241E] focus:outline-none focus:border-[#103B30]"
            />
          </div>
        </div>

        {/* Content Grid */}
        {filteredCourses.length === 0 ? (
          <div className="text-center py-20 bg-[#FFFFFF] border border-[#103B30]/14">
            <GraduationCap className="w-10 h-10 mx-auto text-[#103B30]/50 mb-3" />
            <h3 className="text-xl font-medium font-display text-[#103B30]">
              Aucune formation trouvée
            </h3>
            <p className="text-xs text-[#525E58] mt-1">
              Essayez de modifier vos filtres ou termes de recherche.
            </p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-0">
            {/* Mobile Stepper & Tabs */}
            <div className="sm:hidden space-y-3">
              <div className="bg-[#103B30] text-[#F6F4ED] px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B99A53] truncate">
                    {t('navCourses')}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#F6F4ED]/80">
                    {activeCourseIndex + 1} / {filteredCourses.length}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleStepMobileCourse(-1)}
                    disabled={activeCourseIndex <= 0}
                    aria-label="Formation précédente"
                    className="w-8 h-8 border border-[#F6F4ED]/25 text-[#F6F4ED] flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepMobileCourse(1)}
                    disabled={activeCourseIndex >= filteredCourses.length - 1}
                    aria-label="Formation suivante"
                    className="w-8 h-8 border border-[#F6F4ED]/25 text-[#F6F4ED] flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>

              <div
                ref={mobileTabsRef}
                className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1"
              >
                {filteredCourses.map((course) => {
                  const isActive = activeCourseId === course.id;
                  return (
                    <button
                      key={`course-mobile-tab-${course.id}`}
                      id={`course-mobile-tab-${course.id}`}
                      type="button"
                      onClick={() => handleSelectCoursePath(course.id)}
                      className={`shrink-0 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#103B30] text-[#F6F4ED] border-[#103B30]'
                          : 'bg-[#FFFFFF] text-[#103B30] border-[#103B30]/18'
                      }`}
                    >
                      {course.title[language] || course.title.fr}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Directory */}
              <aside className="hidden sm:block sm:col-span-4 sticky top-24 self-start">
                <div className="bg-[#FFFFFF] border border-[#103B30]/14 overflow-hidden">
                  <div className="px-5 py-4 bg-[#103B30] text-[#F6F4ED] border-b border-[#B99A53]/30">
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A53]">
                      {language === 'ar' ? 'قائمة التخصصات' : 'Index des Formations'}
                    </h3>
                  </div>

                  <div
                    ref={sidebarRef}
                    className="max-h-[calc(100vh-190px)] overflow-y-auto divide-y divide-[#103B30]/10"
                  >
                    {filteredCourses.map((course, idx) => {
                      const isActive = activeCourseId === course.id;
                      return (
                        <button
                          key={`path-item-${course.id}`}
                          id={`path-item-${course.id}`}
                          type="button"
                          onClick={() => handleSelectCoursePath(course.id)}
                          className={`w-full text-left rtl:text-right px-5 py-4 transition-colors flex flex-col gap-1 cursor-pointer ${
                            isActive
                              ? 'bg-[#103B30] text-[#F6F4ED]'
                              : 'bg-[#FFFFFF] hover:bg-[#F6F4ED] text-[#103B30]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 w-full">
                            <span
                              className={`text-[10px] font-mono uppercase tracking-wider ${
                                isActive ? 'text-[#B99A53]' : 'text-[#8E7132]'
                              }`}
                            >
                              {String(idx + 1).padStart(2, '0')} ·{' '}
                              {t(`courseCategory_${course.category}` as any)}
                            </span>
                            <span
                              className={`text-[11px] font-mono tabular-nums ${
                                isActive ? 'text-[#F6F4ED]/80' : 'text-[#525E58]'
                              }`}
                            >
                              {course.priceDZD} {t('dzd')}
                            </span>
                          </div>
                          <span className="text-lg font-medium font-display leading-snug">
                            {course.title[language] || course.title.fr}
                          </span>
                          <span
                            className={`text-xs ${
                              isActive ? 'text-[#F6F4ED]/75' : 'text-[#525E58]'
                            }`}
                          >
                            {course.instructor.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </aside>

              {/* Right Course Monograph Cards */}
              <div className="sm:col-span-8 min-w-0">
                <div
                  ref={mobileCarouselRef}
                  className="flex sm:block overflow-x-auto sm:overflow-visible snap-x snap-mandatory gap-4 sm:gap-0 sm:space-y-20 -mx-5 px-5 sm:mx-0 sm:px-0 pt-16 sm:pt-14 pb-2 sm:pb-0 scrollbar-none"
                >
                  {filteredCourses.map((course) => {
                    const isPastry =
                      course.id === 'course-patisserie' ||
                      course.id === 'course-gateau-traditionnel' ||
                      course.category === 'pastry';
                    const isCoiffure =
                      course.id === 'course-coiffure-femme' ||
                      course.id === 'course-coiffure-homme' ||
                      course.category === 'hairdressing' ||
                      course.category === 'barber';
                    const isCulinary =
                      course.id === 'course-cuisine-traditionnelle' ||
                      course.id === 'course-cuisine-restauration' ||
                      course.category === 'culinary';
                    const isPizza =
                      course.id === 'course-pizza' || course.category === 'pizza';

                    return (
                    <article
                      key={course.id}
                      id={`course-card-${course.id}`}
                      data-course-id={course.id}
                      className={`relative shrink-0 w-[88vw] max-w-[380px] sm:w-full sm:max-w-none snap-center bg-[#FFFFFF] border transition-colors ${
                        activeCourseId === course.id
                          ? 'border-[#103B30]'
                          : 'border-[#103B30]/14'
                      }`}
                    >
                      <FormationStickFigure
                        courseId={course.id}
                        category={course.category}
                        compact
                        className="-top-[64px] sm:-top-[72px] right-4 rtl:right-auto rtl:left-4"
                      />
                      <div className="grid grid-cols-1 md:grid-cols-12">
                        {/* Course Image */}
                        <div
                          className={`relative md:col-span-5 aspect-[4/4.5] md:aspect-auto bg-[#ECE8DB] overflow-hidden ${
                            isPastry
                              ? ''
                              : 'border-b md:border-b-0 md:border-r rtl:md:border-r-0 rtl:md:border-l border-[#103B30]/12'
                          }`}
                        >
                          {course.image ? (
                            <img
                              src={course.image}
                              alt={course.title[language] || course.title.fr}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <div className="w-full h-full bg-[#103B30] flex flex-col items-center justify-center p-8 text-center gap-4">
                              <img
                                src="/logo.png"
                                alt="École Chef Benzaza"
                                className="h-20 w-auto object-contain opacity-90"
                              />
                              <div className="space-y-1">
                                <p className="text-xl font-display font-medium text-[#F6F4ED]">
                                  {course.title[language] || course.title.fr}
                                </p>
                                <p className="text-[11px] uppercase tracking-[0.2em] text-[#B99A53]">
                                  {course.instructor.name}
                                </p>
                              </div>
                            </div>
                          )}

                          {isPastry && (
                            <>
                              <PastryWaveSweep
                                key={`catalog-wave-${course.id}-${activeCategory}`}
                                solidTrail
                              />
                              {/* Desktop vertical white cream wave merging cleanly into the details column */}
                              <div
                                aria-hidden="true"
                                className="hidden md:block absolute -top-5 -bottom-5 -right-[1px] rtl:right-auto rtl:-left-[1px] rtl:-scale-x-100 h-[calc(100%+2.5rem)] w-[40px] pointer-events-none z-20"
                              >
                                <svg
                                  viewBox="0 0 60 600"
                                  preserveAspectRatio="none"
                                  className="w-full h-full animate-wave-ambient-float"
                                >
                                  <path
                                    d="M 24 0 C 2 50, 0 100, 22 150 S 44 250, 20 300 S 0 400, 24 450 S 44 535, 18 600 L 60 600 L 60 0 Z"
                                    fill="#F6F4ED"
                                    fillOpacity="0.65"
                                  />
                                  <path
                                    d="M 34 0 C 12 50, 10 100, 32 150 S 54 250, 30 300 S 10 400, 34 450 S 54 535, 28 600 L 60 600 L 60 0 Z"
                                    fill="#FFFFFF"
                                  />
                                  <path
                                    d="M 34 0 C 12 50, 10 100, 32 150 S 54 250, 30 300 S 10 400, 34 450 S 54 535, 28 600"
                                    fill="none"
                                    stroke="#B99A53"
                                    strokeWidth="1.6"
                                    strokeOpacity="0.85"
                                    vectorEffect="nonScalingStroke"
                                  />
                                </svg>
                              </div>
                              {/* Mobile horizontal white cream wave merging down into card details */}
                              <PastryWaveSeam
                                side="bottom"
                                className="md:hidden absolute -bottom-[1px] inset-x-0 z-20"
                              />
                            </>
                          )}

                          {isCoiffure && (
                            <CoiffureStrandSweep
                              key={`catalog-coiffure-${course.id}-${activeCategory}`}
                              solidTrail
                            />
                          )}

                          {isCulinary && (
                            <OvenDoorSweep
                              key={`catalog-oven-${course.id}-${activeCategory}`}
                              solidTrail
                            />
                          )}

                          {isPizza && (
                            <PizzaSpinSweep
                              key={`catalog-pizza-${course.id}-${activeCategory}`}
                              solidTrail
                            />
                          )}
                        </div>

                        {/* Course Details */}
                        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                          <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-[#8E7132] font-medium">
                              <span className="flex items-center gap-1.5">
                                <Clock className="w-3.5 h-3.5" />
                                <span>{course.duration[language] || course.duration.fr}</span>
                              </span>
                              <span className="font-mono tabular-nums font-semibold text-[#103B30]">
                                {course.priceDZD.toLocaleString()} {t('dzd')}
                              </span>
                            </div>

                            <div>
                              <h2 className="text-2xl sm:text-3xl font-medium text-[#103B30] font-display leading-tight">
                                {course.title[language] || course.title.fr}
                              </h2>
                              <div className="text-xs font-semibold text-[#10241E] mt-1.5">
                                {course.instructor.name} —{' '}
                                <span className="font-normal text-[#525E58]">
                                  {course.instructor.role[language] || course.instructor.role.fr}
                                </span>
                              </div>
                            </div>

                            <p className="text-xs sm:text-sm text-[#525E58] leading-relaxed">
                              {course.fullDesc[language] || course.fullDesc.fr}
                            </p>

                            <div className="pt-3 border-t border-[#103B30]/10 space-y-2">
                              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#103B30]">
                                {t('courseObjectives')}
                              </div>
                              <ul className="space-y-1.5">
                                {(course.objectives[language] || course.objectives.fr)
                                  .slice(0, 3)
                                  .map((obj, i) => (
                                    <li
                                      key={i}
                                      className="flex items-start gap-2 text-xs text-[#525E58]"
                                    >
                                      <span className="text-[#B99A53] mt-0.5">—</span>
                                      <span>{obj}</span>
                                    </li>
                                  ))}
                              </ul>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-[#103B30]/12 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedCourse(course)}
                              className="px-4 py-2.5 border border-[#103B30]/30 hover:border-[#103B30] text-[#103B30] text-xs font-semibold uppercase tracking-[0.12em] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                            >
                              <span>{t('viewDetails')}</span>
                              <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? 'rotate-180' : ''}`} />
                            </button>

                            <button
                              type="button"
                              onClick={() => onOpenRegistration(course.id)}
                              className="px-5 py-2.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.12em] transition-colors text-center cursor-pointer"
                            >
                              {t('registerNow')}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Detailed Syllabus Modal */}
      {selectedCourse && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#0A261E]/75 flex items-start sm:items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedCourse(null)}
        >
          <div
            className="relative bg-[#FFFFFF] text-[#10241E] w-full max-w-3xl border border-[#B99A53]/50 my-4 max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#103B30] text-[#F6F4ED] flex items-center justify-between gap-4 border-b border-[#B99A53]/40 shrink-0">
              <div className="min-w-0">
                <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#B99A53] block mb-1">
                  Programme de Formation Certifiante
                </span>
                <h3 className="text-xl sm:text-2xl font-medium font-display text-[#F6F4ED] truncate">
                  {selectedCourse.title[language] || selectedCourse.title.fr}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCourse(null)}
                className="p-2 text-[#F6F4ED]/80 hover:text-[#B99A53] transition-colors shrink-0 cursor-pointer"
                aria-label={t('close')}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#103B30]/14 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#103B30]/14 bg-[#F6F4ED]">
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                    {t('courseDuration')}
                  </span>
                  <strong className="text-xs text-[#103B30] block mt-1">
                    {selectedCourse.duration[language] || selectedCourse.duration.fr}
                  </strong>
                </div>
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                    {t('coursePrice')}
                  </span>
                  <strong className="text-xs text-[#103B30] font-mono tabular-nums block mt-1">
                    {selectedCourse.priceDZD.toLocaleString()} {t('dzd')}
                  </strong>
                </div>
                <div className="p-4">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                    {t('courseInstructor')}
                  </span>
                  <strong className="text-xs text-[#103B30] block mt-1">
                    {selectedCourse.instructor.name}
                  </strong>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E7132]">
                  Présentation de la formation
                </h4>
                <p className="text-sm text-[#525E58] leading-relaxed">
                  {selectedCourse.fullDesc[language] || selectedCourse.fullDesc.fr}
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E7132]">
                  {t('courseObjectives')}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(selectedCourse.objectives[language] || selectedCourse.objectives.fr).map(
                    (obj, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#10241E]">
                        <CheckCircle2 className="w-4 h-4 text-[#103B30] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E7132]">
                  {t('courseSchedules')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {(selectedCourse.schedules[language] || selectedCourse.schedules.fr).map(
                    (sch, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-[#F6F4ED] border border-[#103B30]/14 text-xs text-[#103B30] font-medium"
                      >
                        {sch}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F6F4ED] border-t border-[#103B30]/14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shrink-0">
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#525E58] block">
                  Tarif de la session
                </span>
                <span className="text-lg font-semibold font-mono text-[#103B30] tabular-nums">
                  {selectedCourse.priceDZD.toLocaleString()} {t('dzd')}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="px-5 py-2.5 bg-[#FFFFFF] border border-[#103B30]/25 text-xs font-semibold uppercase tracking-[0.12em] text-[#103B30] cursor-pointer"
                >
                  {t('close')}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedCourse.id;
                    setSelectedCourse(null);
                    onOpenRegistration(id);
                  }}
                  className="px-6 py-2.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  {t('registerNow')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
