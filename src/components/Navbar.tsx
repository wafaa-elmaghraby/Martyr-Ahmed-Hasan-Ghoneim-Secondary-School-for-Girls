import React, { useEffect, useState } from 'react';
import { Lang, SCHOOL_INFO } from '../data/schoolData';

export type RoutePath =
  | '/'
  | '/about'
  | '/counselor'
  | '/campus'
  | '/academics'
  | '/achievements'
  | '/contact';

interface NavbarProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  lang: Lang;
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  lang,
  onToggleLang,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 75);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { path: RoutePath; label: { en: string; ar: string } }[] = [
    { path: '/', label: { en: 'Home', ar: 'الرئيسية' } },
    { path: '/about', label: { en: 'About', ar: 'عن المدرسة' } },
    { path: '/campus', label: { en: 'Campus', ar: 'الحرم المدرسي' } },
    { path: '/academics', label: { en: 'Academics', ar: 'الدراسة' } },
    { path: '/achievements', label: { en: 'Achievements', ar: 'الإنجازات والأنشطة' } },
    { path: '/contact', label: { en: 'Contact', ar: 'تواصل معنا' } },
  ];

  const navBgClass = !scrolled
    ? 'bg-black/25 backdrop-blur-md border-b border-white/10'
    : 'bg-black/60 backdrop-blur-xl border-b border-white/15 shadow-sm';

  const linkClass = (active: boolean) =>
    `px-2.5 lg:px-3 py-1.5 uppercase font-bold text-[12px] sm:text-[13px] xl:text-[14px] whitespace-nowrap shrink-0 transition-colors duration-200 rounded cursor-pointer ${
      active
        ? 'text-white bg-white/15'
        : 'text-white/80 hover:text-white hover:bg-white/10'
    }`;

  return (
    <nav className={`fixed top-0 left-0 right-0 ${navBgClass} z-50 transition-all duration-300`}>
      <div className="max-w-[1140px] mx-auto px-3 sm:px-4 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 xl:gap-4">
        {/* Brand Lockup with Transparent School Logo */}
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2.5 text-white text-start cursor-pointer min-w-0 shrink focus-visible:outline-2 focus-visible:outline-white"
        >
          <img
            src="./assets/aistudio/845c81bd-6339-4b72-ab2b-07b64d18b64c_61abf883.png"
            alt={SCHOOL_INFO.shortBrandSubtitle[lang]}
            className="h-9 sm:h-11 xl:h-12 w-auto object-contain shrink-0"
          />
          <div className="leading-tight min-w-0">
            <span className="block text-[12px] sm:text-[14.5px] xl:text-[15.5px] font-bold tracking-tight sm:whitespace-nowrap">
              {SCHOOL_INFO.shortBrandTitle[lang]}
            </span>
            <span
              dir="rtl"
              className="block text-[10px] sm:text-[11px] xl:text-[11.5px] tracking-normal text-[#e4e3e5] font-light whitespace-nowrap mt-0.5"
            >
              {SCHOOL_INFO.shortBrandSubtitle[lang]}
            </span>
          </div>
        </button>

        {/* Standalone Outside Language Switcher (always on top row on mobile, far end on desktop) */}
        <div className="lg:order-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLang}
            className="px-3 py-1.5 text-xs font-semibold border border-white/35 text-white rounded hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            aria-label="Switch language"
          >
            {lang === 'en' ? 'العربية' : 'EN'}
          </button>
        </div>

        {/* All Direct Top-Bar Links (Visible at all screen widths — no dropdowns or hamburger drawer) */}
        <div className="order-3 lg:order-2 w-full lg:w-auto lg:ms-auto flex items-center justify-center lg:justify-end flex-wrap gap-1 pt-1.5 lg:pt-0 border-t border-white/10 lg:border-t-0">
          {navItems.map((item) => (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path)}
              className={linkClass(currentPath === item.path)}
            >
              {item.label[lang]}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};
