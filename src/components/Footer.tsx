import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string) => void;
  onOpenRegistration: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRegistration }) => {
  const { t, settings, language } = useApp();

  const handleNav = (view: string) => {
    onNavigate(view);
    if (view !== 'courses') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#103B30] text-[#F6F4ED] border-t border-[#B99A53]/35 pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#F6F4ED]/12">
          {/* Col 1 (4 cols): Brand Identity */}
          <div className="md:col-span-4 space-y-5">
            <img
              src="/logo.png"
              alt="Logo Officiel École Chef Benzaza"
              className="h-14 w-auto object-contain"
            />
            <p className="text-base font-display italic text-[#F6F4ED] leading-relaxed">
              « {settings.slogan[language] || settings.slogan.fr} »
            </p>
            <p className="text-xs text-[#F6F4ED]/72 leading-relaxed max-w-sm">
              {language === 'ar'
                ? 'المؤسسة التكوينية المرجعية في مستغانم لتكوين المحترفين في فنون الطهي، الحلويات، البيتزا والحلاقة بشهادات معتمدة.'
                : "Académie de formation professionnelle à Mostaganem dédiée aux arts culinaires, à la pâtisserie, à la pizza napolitaine et aux métiers de la coiffure."}
            </p>

            {/* Official Social Links — Facebook, Instagram, TikTok (No YouTube) */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://www.facebook.com/share/1FJFEqnjYa/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Officiel École Chef Benzaza"
                className="w-9 h-9 border border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.28.22-.5.5-.5z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/ecole_chef_benzaza?dmpr=MTlvMjRyMzRzM3dtYw=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Officiel École Chef Benzaza"
                className="w-9 h-9 border border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://www.tiktok.com/@ecolechefbenzaza?_r=1&_t=ZS-9CfMwSQPgZD"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Officiel École Chef Benzaza"
                className="w-9 h-9 border border-[#F6F4ED]/25 hover:border-[#B99A53] text-[#F6F4ED] hover:text-[#B99A53] flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.23 8.23 0 0 0 4.76 1.5V6.86a4.82 4.82 0 0 1-1-.17z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 2 (3 cols): Programmes */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A53]">
              {t('navCourses')}
            </h4>
            <ul className="space-y-3 text-xs text-[#F6F4ED]/80">
              {[
                'courseCategory_pastry',
                'courseCategory_pizza',
                'courseCategory_culinary',
                'courseCategory_barber',
                'courseCategory_hairdressing',
              ].map((key) => (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => handleNav('courses')}
                    className="hover:text-[#B99A53] transition-colors flex items-center justify-between w-full text-left rtl:text-right cursor-pointer"
                  >
                    <span>{t(key as any)}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#B99A53]/70 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (2 cols): Navigation */}
          <div className="md:col-span-2 space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A53]">
              Navigation
            </h4>
            <ul className="space-y-3 text-xs text-[#F6F4ED]/80">
              {[
                { id: 'home', label: t('navHome') },
                { id: 'about', label: t('navAbout') },
                { id: 'store', label: t('navStore') },
                { id: 'salon', label: t('navSalon') },
                { id: 'gallery', label: t('navGallery') },
                { id: 'contact', label: t('navContact') },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className="hover:text-[#B99A53] transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenRegistration}
                  className="text-[#B99A53] font-semibold hover:underline cursor-pointer"
                >
                  {t('registerNow')}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4 (3 cols): Campus & Contact */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B99A53]">
              {t('contactTitle')}
            </h4>

            <div className="space-y-3 text-xs text-[#F6F4ED]/80 leading-relaxed">
              <p>
                {settings.address}, {settings.city}, {settings.country}
              </p>

              <div className="font-mono tabular-nums text-[#F6F4ED] flex flex-wrap gap-x-2" dir="ltr">
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="hover:text-[#B99A53] transition-colors"
                >
                  {settings.phone}
                </a>
                <span className="text-[#F6F4ED]/40">/</span>
                <a
                  href={`tel:${settings.phoneSecondary.replace(/\s+/g, '')}`}
                  className="hover:text-[#B99A53] transition-colors"
                >
                  {settings.phoneSecondary}
                </a>
              </div>

              <p>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#B99A53] transition-colors"
                >
                  {settings.email}
                </a>
              </p>

              <p className="text-[#F6F4ED]/70">
                {settings.openingHours[language] || settings.openingHours.fr}
              </p>
            </div>

            <div>
              <a
                href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}?text=${encodeURIComponent(
                  language === 'ar'
                    ? 'السلام عليكم، أود الاستفسار عن التسجيل في مدرسة الشيف بن زازة'
                    : 'Bonjour, je souhaite me renseigner sur les formations de l’École Chef Benzaza.'
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#B99A53]/60 hover:bg-[#B99A53] text-[#B99A53] hover:text-[#0A261E] text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors"
              >
                <span>WhatsApp Officiel</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Admin Access */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#F6F4ED]/60 tracking-wide">
          <div>
            © {new Date().getFullYear()} ECOLE CHEF BENZAZA — Mostaganem, Algérie.
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleNav('admin')}
              className="hover:text-[#B99A53] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#B99A53]" />
              <span>{t('navAdmin')}</span>
            </button>
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="hover:text-[#B99A53] transition-colors cursor-pointer"
            >
              Plan d’accès
            </button>
          </div>
        </div>

        <div className="pt-5 text-center text-[9px] uppercase tracking-[0.22em] text-[#F6F4ED]/35">
          DEVELOPED BY ZAITI &amp; OSTMANE
        </div>
      </div>
    </footer>
  );
};
