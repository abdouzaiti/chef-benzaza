import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface IntroSplashProps {
  onComplete: () => void;
  onStartFlight?: () => void;
}

interface FlyState {
  top: number;
  left: number;
  width: number;
  height: number;
  deltaX: number;
  deltaY: number;
  scale: number;
  active: boolean;
}

export const IntroSplash: React.FC<IntroSplashProps> = ({ onComplete, onStartFlight }) => {
  const { language, setLanguage, isRtl } = useApp();
  const [phase, setPhase] = useState<'enter' | 'ready' | 'flying' | 'done'>('enter');
  const splashLogoRef = useRef<HTMLImageElement>(null);
  const [flyState, setFlyState] = useState<FlyState | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPhase('ready');
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  // Kick off GPU transform flight on the next paint after detaching logo
  useEffect(() => {
    if (!flyState || flyState.active) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setFlyState((prev) => (prev ? { ...prev, active: true } : null));
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [flyState]);

  const handleEnterSite = () => {
    if (phase === 'flying' || phase === 'done') return;

    onStartFlight?.();

    const targetEl = document.getElementById('header-brand-logo-img');
    const sourceEl = splashLogoRef.current;

    if (targetEl && sourceEl) {
      const targetRect = targetEl.getBoundingClientRect();
      const sourceRect = sourceEl.getBoundingClientRect();

      setFlyState({
        top: sourceRect.top,
        left: sourceRect.left,
        width: sourceRect.width,
        height: sourceRect.height,
        deltaX: targetRect.left - sourceRect.left,
        deltaY: targetRect.top - sourceRect.top,
        scale: targetRect.height / sourceRect.height,
        active: false,
      });
    }

    setPhase('flying');

    setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1160);
  };

  if (phase === 'done') return null;

  const isFlying = phase === 'flying';

  return (
    <div
      dir="ltr"
      className={`fixed inset-0 z-50 h-[100dvh] w-full select-none overflow-hidden bg-transparent ${
        isFlying ? 'pointer-events-none' : ''
      }`}
      aria-label="Accueil École Chef Benzaza"
    >
      {/* Detached Flying Gold Logo (glides cleanly above the receding waves to navbar) */}
      {flyState && (
        <img
          src="/logo.png"
          alt="Logo Officiel École Chef Benzaza"
          style={{
            position: 'fixed',
            top: flyState.top,
            left: flyState.left,
            width: flyState.width,
            height: flyState.height,
            transformOrigin: 'top left',
            transform: flyState.active
              ? `translate3d(${flyState.deltaX}px, ${flyState.deltaY}px, 0) scale(${flyState.scale})`
              : 'translate3d(0px, 0px, 0) scale(1)',
            transition: 'transform 850ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="z-50 object-contain pointer-events-none"
        />
      )}

      {/* Split Curtain Canvas */}
      <div className="relative w-full h-full flex">
        {/* TRAILING WAVE 2 (Warm Cream #F6F4ED — steps away last to create layered pastry-cream waves) */}
        {isFlying && (
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 ${
              isRtl ? 'right-0 animate-wave-trail-2-rtl' : 'left-0 animate-wave-trail-2'
            } w-full lg:w-[60%] bg-[#F6F4ED] z-[18]`}
          >
            <div
              className={`absolute -top-6 -bottom-6 h-[calc(100%+3rem)] w-[92px] pointer-events-none ${
                isRtl ? 'right-[calc(100%-2px)] -scale-x-100' : 'left-[calc(100%-2px)]'
              }`}
            >
              <svg
                viewBox="0 0 90 900"
                preserveAspectRatio="none"
                className="w-full h-full animate-wave-ripple"
              >
                <path
                  d="M 0 0 L 42 0 C 76 70, 78 140, 46 210 S 14 345, 48 415 S 80 555, 44 625 S 18 755, 52 900 L 0 900 Z"
                  fill="#F6F4ED"
                />
                <path
                  d="M 42 0 C 76 70, 78 140, 46 210 S 14 345, 48 415 S 80 555, 44 625 S 18 755, 52 900"
                  fill="none"
                  stroke="#B99A53"
                  strokeWidth="2"
                  strokeOpacity="0.8"
                  vectorEffect="nonScalingStroke"
                />
              </svg>
            </div>
          </div>
        )}

        {/* TRAILING WAVE 1 (Deep Sage #184E40 — steps away middle wave) */}
        {isFlying && (
          <div
            aria-hidden="true"
            className={`absolute inset-y-0 ${
              isRtl ? 'right-0 animate-wave-trail-1-rtl' : 'left-0 animate-wave-trail-1'
            } w-full lg:w-[60%] bg-[#184E40] z-[19]`}
          >
            <div
              className={`absolute -top-6 -bottom-6 h-[calc(100%+3rem)] w-[88px] pointer-events-none ${
                isRtl ? 'right-[calc(100%-2px)] -scale-x-100' : 'left-[calc(100%-2px)]'
              }`}
            >
              <svg
                viewBox="0 0 90 900"
                preserveAspectRatio="none"
                className="w-full h-full animate-wave-ripple"
              >
                <path
                  d="M 0 0 L 46 0 C 78 65, 76 135, 44 205 S 16 335, 50 405 S 78 545, 42 615 S 20 750, 54 900 L 0 900 Z"
                  fill="#184E40"
                />
                <path
                  d="M 46 0 C 78 65, 76 135, 44 205 S 16 335, 50 405 S 78 545, 42 615 S 20 750, 54 900"
                  fill="none"
                  stroke="#F6F4ED"
                  strokeWidth="1.5"
                  strokeOpacity="0.55"
                  vectorEffect="nonScalingStroke"
                />
              </svg>
            </div>
          </div>
        )}

        {/* PRIMARY WING (Forest Green #103B30 — Left on LTR, Right on RTL) */}
        <div
          className={`relative z-20 w-full lg:w-[60%] h-full bg-[#103B30] flex flex-col justify-between px-6 sm:px-10 py-6 sm:py-8 ${
            isRtl ? 'lg:ml-auto lg:pr-14 lg:pl-12' : 'lg:pl-14 lg:pr-12'
          } ${
            isFlying
              ? isRtl
                ? 'animate-wave-curtain-exit-rtl'
                : 'animate-wave-curtain-exit'
              : ''
          }`}
        >
          {/* Wavy Pastry-Cream Edge Overhanging Adjacent White Wing */}
          <div
            aria-hidden="true"
            className={`absolute -top-6 -bottom-6 h-[calc(100%+3rem)] w-[84px] pointer-events-none z-20 ${
              isRtl ? 'right-[calc(100%-2px)] -scale-x-100' : 'left-[calc(100%-2px)]'
            }`}
          >
            <svg
              viewBox="0 0 90 900"
              preserveAspectRatio="none"
              className={`w-full h-full ${isFlying ? 'animate-wave-ripple' : ''}`}
            >
              {/* Soft warm crème shadow ribbon ahead of main green wave */}
              <path
                d="M 0 0 L 54 0 C 84 65, 86 135, 56 200 S 28 330, 58 400 S 86 545, 54 615 S 28 745, 62 900 L 0 900 Z"
                fill="#F6F4ED"
                fillOpacity="0.28"
              />
              {/* Main Forest Green Wave seamlessly extending the primary wing */}
              <path
                d="M 0 0 L 42 0 C 72 65, 74 135, 46 200 S 18 330, 48 400 S 76 545, 42 615 S 18 745, 52 900 L 0 900 Z"
                fill="#103B30"
              />
              {/* Gold piping contour along the wave crest */}
              <path
                d="M 42 0 C 72 65, 74 135, 46 200 S 18 330, 48 400 S 76 545, 42 615 S 18 745, 52 900"
                fill="none"
                stroke="#B99A53"
                strokeWidth="1.75"
                strokeOpacity="0.85"
                vectorEffect="nonScalingStroke"
              />
            </svg>
          </div>

          {/* Top Bar */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="relative z-10 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-[1px] bg-[#B99A53]" aria-hidden="true" />
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B99A53]">
                {language === 'ar' ? 'مستغانم · الجزائر' : 'Mostaganem · Algérie'}
              </span>
            </div>

            {/* Mobile Language Switcher */}
            <div
              className="lg:hidden inline-flex items-center border border-[#F6F4ED]/25 bg-[#0A261E]/35"
              role="group"
              aria-label="Sélecteur de langue"
            >
              {(['fr', 'ar'] as Language[]).map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B99A53] text-[#0A261E]'
                        : 'text-[#F6F4ED]/80 hover:text-[#FFFFFF]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Editorial Column */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className={`relative z-10 max-w-xl mx-auto lg:mx-0 w-full flex flex-col items-center lg:items-start text-center lg:text-left rtl:lg:text-right my-auto py-4 ${
              isRtl ? 'lg:mr-auto lg:ml-8' : 'lg:ml-auto lg:mr-8'
            }`}
          >
            <h1 className="sr-only">
              Chef Benzaza — Académie Professionnelle Mostaganem
            </h1>

            <div
              className={`w-full flex justify-center lg:justify-start transition-all duration-700 ease-out ${
                phase === 'enter' ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
              }`}
            >
              <img
                ref={splashLogoRef}
                src="/logo.png"
                alt="Logo Officiel École Chef Benzaza"
                className={`block w-full max-w-[260px] sm:max-w-[350px] lg:max-w-[400px] h-auto max-h-[25dvh] sm:max-h-[29dvh] object-contain ${
                  flyState ? 'opacity-0' : 'opacity-100'
                }`}
              />
            </div>

            <div className="mt-6 sm:mt-8 space-y-4">
              <p className="text-2xl sm:text-4xl lg:text-[2.65rem] font-medium font-display text-[#F6F4ED] leading-[1.15]">
                {language === 'ar' ? (
                  <>
                    التميّز في{' '}
                    <span className="border-b-2 border-dotted border-[#B99A53] pb-1">
                      فنون الطهي والمهن الحرفية
                    </span>
                    .
                  </>
                ) : (
                  <>
                    L&apos;art du geste{' '}
                    <span className="border-b-2 border-dotted border-[#B99A53] pb-1">
                      culinaire &amp; pâtissier
                    </span>
                    .
                  </>
                )}
              </p>

              <p className="text-xs sm:text-sm text-[#F6F4ED]/78 leading-relaxed">
                {language === 'ar'
                  ? 'الحلويات، الطهي الفندقي، البيتزا الإيطالية والحلاقة — تكوين تطبيقي 100% تحت إشراف نخبة من الأساتذة.'
                  : 'Pâtisserie fine, haute cuisine, pizza napolitaine et coiffure — une formation pratique d’excellence au cœur de Mostaganem.'}
              </p>
            </div>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <button
                type="button"
                onClick={handleEnterSite}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] text-xs font-semibold uppercase tracking-[0.16em] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F4ED]"
              >
                <span>{language === 'ar' ? 'دخول الموقع' : 'Entrer à l’académie'}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                    isRtl ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <span className="text-[11px] uppercase tracking-[0.16em] text-[#F6F4ED]/60 hidden sm:inline">
                {language === 'ar' ? 'موسم التكوين 2026' : 'Sessions Ouvertes · Mostaganem'}
              </span>
            </div>
          </div>

          {/* Bottom Bar */}
          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#F6F4ED]/55"
          >
            <span>
              {language === 'ar' ? 'مستغانم · التكوين المهني' : 'École Chef Benzaza · Mostaganem'}
            </span>
            <span className="lg:hidden">
              {language === 'ar' ? 'معتمد من طرف الدولة' : 'Agréé par l’État'}
            </span>
          </div>
        </div>

        {/* ADJACENT WHITE WING (Crisp White #FFFFFF — Right on LTR, Left on RTL) */}
        <div
          className={`hidden lg:flex absolute inset-y-0 ${
            isRtl ? 'left-0' : 'right-0'
          } z-10 w-[45%] h-full bg-[#FFFFFF] overflow-hidden flex-col justify-between px-10 py-8 transition-all duration-[380ms] ease-out ${
            isFlying
              ? isRtl
                ? 'opacity-0 translate-x-10'
                : 'opacity-0 -translate-x-10'
              : 'opacity-100 translate-x-0'
          }`}
        >
          <div className={`relative z-10 flex items-center ${isRtl ? 'justify-start' : 'justify-end'}`}>
            <div
              className="inline-flex items-center border border-[#103B30]/20 bg-[#FFFFFF]"
              role="group"
              aria-label="Sélecteur de langue"
            >
              {(['fr', 'ar'] as Language[]).map((lang) => {
                const active = language === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    className={`px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#B99A53] text-[#0A261E]'
                        : 'text-[#525E58] hover:text-[#103B30]'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            className={`relative z-10 flex items-center ${
              isRtl ? 'justify-start' : 'justify-end'
            } text-[11px] tracking-[0.16em] uppercase text-[#103B30]/75 font-medium`}
          >
            <span>{language === 'ar' ? 'معتمد من طرف الدولة' : 'Agréé par l’État'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
