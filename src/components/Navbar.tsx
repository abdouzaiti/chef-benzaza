import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Language } from '../types';
import { ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onOpenRegistration: () => void;
  isLogoHidden?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenRegistration,
  isLogoHidden = false,
}) => {
  const { language, setLanguage, t, cartTotalQuantity, setIsCartOpen } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHome = currentView === 'home';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentView]);

  const navLinks = [
    { id: 'home', label: t('navHome') },
    { id: 'courses', label: t('navCourses') },
    { id: 'store', label: t('navStore') },
    { id: 'salon', label: t('navSalon') },
    { id: 'gallery', label: t('navGallery') },
    { id: 'about', label: t('navAbout') },
    { id: 'contact', label: t('navContact') },
  ];

  const handleLangChange = (lang: Language) => {
    setLanguage(lang);
  };

  const handleNavClick = (viewId: string) => {
    onNavigate(viewId);
    setMobileMenuOpen(false);
    if (viewId !== 'courses') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isTransparentTop = isHome && !isScrolled && !mobileMenuOpen;

  return (
    <header
      className={`${
        isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } min-h-[100px] z-40 transition-colors duration-300 ${
        isTransparentTop
          ? 'bg-gradient-to-b from-[#0A261E]/85 to-transparent border-b border-transparent text-[#F6F4ED]'
          : 'bg-[#FFFFFF] border-b border-[#103B30]/12 text-[#103B30] shadow-[0_1px_12px_rgba(16,59,48,0.06)]'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-[100px] flex items-center justify-between gap-4">
        {/* Zone 1: Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center text-left rtl:text-right shrink-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B99A53] cursor-pointer"
          aria-label="Accueil École Chef Benzaza"
        >
          <img
            id="header-brand-logo-img"
            src="/logo.png"
            alt="Logo Officiel École Chef Benzaza"
            className={`h-9 sm:h-11 w-auto max-w-[110px] sm:max-w-none object-contain transition-opacity duration-300 ${
              isLogoHidden ? 'opacity-0' : 'opacity-100'
            }`}
          />
        </button>

        {/* Zone 2: Centered Navigation (Manrope Medium) */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center justify-center gap-6 xl:gap-8"
        >
          {navLinks.map((link) => {
            const isActive = currentView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative py-2 text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none ${
                  isTransparentTop
                    ? isActive
                      ? 'text-[#B99A53]'
                      : 'text-[#F6F4ED]/88 hover:text-[#FFFFFF]'
                    : isActive
                      ? 'text-[#103B30] font-semibold'
                      : 'text-[#525E58] hover:text-[#103B30]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] transition-transform duration-300 origin-left rtl:origin-right ${
                    isTransparentTop ? 'bg-[#B99A53]' : 'bg-[#B99A53]'
                  } ${isActive ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switcher, Shopping Bag, Registration Action & Mobile Trigger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Switcher */}
          <div
            className={`inline-flex items-center border h-9 transition-colors ${
              isTransparentTop ? 'border-[#F6F4ED]/25' : 'border-[#103B30]/18'
            }`}
            role="group"
            aria-label="Langue"
          >
            {(['fr', 'ar'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleLangChange(lang)}
                className={`h-full px-2.5 text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                  language === lang
                    ? isTransparentTop
                      ? 'bg-[#B99A53] text-[#0A261E]'
                      : 'bg-[#103B30] text-[#F6F4ED]'
                    : isTransparentTop
                      ? 'text-[#F6F4ED]/80 hover:text-[#FFFFFF]'
                      : 'text-[#525E58] hover:text-[#103B30]'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>

          {/* Shopping Bag */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className={`relative w-9 h-9 flex items-center justify-center border transition-colors cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B99A53] ${
              isTransparentTop
                ? 'border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53]'
                : 'border-[#103B30]/18 hover:border-[#103B30] text-[#103B30] hover:text-[#8E7132]'
            }`}
            aria-label={t('cart')}
          >
            <ShoppingBag className="w-4 h-4" />
            {cartTotalQuantity > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#B99A53] text-[#0A261E] text-[10px] font-bold w-4 h-4 flex items-center justify-center tabular-nums">
                {cartTotalQuantity}
              </span>
            )}
          </button>

          {/* Primary Registration Action */}
          <button
            type="button"
            onClick={onOpenRegistration}
            className={`hidden sm:inline-flex items-center justify-center h-9 px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors whitespace-nowrap cursor-pointer focus:outline-none ${
              isTransparentTop
                ? 'bg-[#B99A53] hover:bg-[#C9AA63] text-[#0A261E] focus-visible:ring-1 focus-visible:ring-[#F6F4ED]'
                : 'bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] focus-visible:ring-1 focus-visible:ring-[#B99A53]'
            }`}
          >
            {t('registerShort')}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden w-10 h-10 flex items-center justify-center border transition-colors cursor-pointer ${
              isTransparentTop
                ? 'border-[#F6F4ED]/25 text-[#F6F4ED] hover:border-[#B99A53] hover:text-[#B99A53]'
                : 'border-[#103B30]/18 text-[#103B30] hover:border-[#103B30]'
            }`}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#103B30]/12 px-5 py-6 max-h-[calc(100dvh-100px)] overflow-y-auto">
          <nav className="flex flex-col divide-y divide-[#103B30]/10">
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`py-3.5 text-left rtl:text-right text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'text-[#103B30] font-semibold'
                      : 'text-[#525E58] hover:text-[#103B30]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-4 h-[1.5px] bg-[#B99A53]" />}
                </button>
              );
            })}
          </nav>

          <div className="pt-5 mt-3 border-t border-[#103B30]/12 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegistration();
              }}
              className="w-full py-3.5 bg-[#103B30] hover:bg-[#0A261E] text-[#F6F4ED] text-xs font-semibold uppercase tracking-[0.16em] text-center cursor-pointer"
            >
              {t('registerNow')}
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className="w-full py-3 border border-[#103B30]/20 text-[#525E58] hover:text-[#103B30] hover:border-[#103B30] text-xs font-medium uppercase tracking-[0.14em] text-center cursor-pointer"
            >
              {t('navAdmin')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
