import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Mail } from 'lucide-react';
import { AchievementsShowcase } from '../components/AchievementsShowcase';
import { RoutePath } from '../components/Navbar';
import { SchoolPhoto } from '../components/SchoolMedia';
import {
  HERO_SLIDES,
  HOME_SECTIONS,
  Lang,
  PRINCIPAL_COUNSELING_PROFILE,
  SCHOOL_INFO,
} from '../data/schoolData';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
  lang: Lang;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, lang }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    const target = HERO_SLIDES[0].typewriter[lang];
    setTypedText('');
    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedText(target.slice(0, index));
      if (index >= target.length) {
        window.clearInterval(interval);
      }
    }, 65);
    return () => window.clearInterval(interval);
  }, [lang]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div>
      {/* 1. Full-Width Hero Carousel with White Text Overlaid */}
      <section className="relative w-full h-[460px] sm:h-[520px] lg:h-[560px] overflow-hidden bg-neutral-900">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.image}
            alt={slide.typewriter[lang]}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover ${slide.imgPosition || 'object-center'} transition-opacity duration-700 ${
              idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/70" />

        <div className="relative z-10 h-full max-w-[1000px] mx-auto px-12 sm:px-16 pt-16 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-2.5 text-balance drop-shadow-md">
            {activeSlide === 0 ? (
              <>
                <span>{typedText}</span>
                <span className="inline-block w-[3px] h-[0.85em] bg-white/85 align-middle ms-1 animate-pulse" />
              </>
            ) : (
              currentSlide.typewriter[lang]
            )}
          </h1>
          <p
            dir="rtl"
            className="text-sm sm:text-lg text-white/95 font-light mb-3 drop-shadow"
          >
            {SCHOOL_INFO.shortBrandSubtitle[lang]}
          </p>
          <p className="text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed mb-6 drop-shadow">
            {currentSlide.subtitle[lang]}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/about')}
              className="bg-white text-[#1c1a3c] hover:bg-[#e4e3e5] px-7 py-2 rounded-full text-sm font-bold transition-colors shadow-md cursor-pointer"
            >
              {HOME_SECTIONS.overview.cta[lang]}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/achievements')}
              className="border border-white/75 bg-black/25 backdrop-blur-xs text-white hover:bg-white/20 px-7 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'en' ? 'Honors & Awards' : 'الإنجازات والجوائز'}
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={prevSlide}
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 p-2 text-white bg-black/35 hover:bg-black/65 backdrop-blur-xs rounded-full transition-colors cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 p-2 text-white bg-black/35 hover:bg-black/65 backdrop-blur-xs rounded-full transition-colors cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`h-[3px] w-8 rounded-full transition-all cursor-pointer ${
                idx === activeSlide ? 'bg-white opacity-100' : 'bg-white/45 hover:opacity-85'
              }`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. Concise Overview + Admissions Band */}
      <section className="py-10 bg-white text-center border-b border-slate-100">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head !normal-case">
            <h2>{HOME_SECTIONS.overview.heading[lang]}</h2>
          </div>
          <p className="text-base sm:text-lg font-light text-[#495057] max-w-4xl mx-auto leading-relaxed">
            {HOME_SECTIONS.overview.body[lang]}
          </p>
        </div>
      </section>

      {/* 3. Academics & Graduates Quick Cards (#f0f0f0) */}
      <section className="bg-[#f0f0f0] py-10">
        <div className="max-w-[1140px] mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-[14px] overflow-hidden shadow-xs flex flex-col">
            <div className="h-[200px] sm:h-[220px] w-full overflow-hidden">
              <SchoolPhoto
                src="./images/drive/drive_17sHBWj3Yz9a.jpg"
                alt={HOME_SECTIONS.academics.title[lang]}
                className="w-full h-full"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between text-center">
              <div>
                <h2 className="text-2xl font-semibold text-[#1c1a3c] mb-2">
                  {HOME_SECTIONS.academics.title[lang]}
                </h2>
                <p className="text-sm sm:text-base text-[#495057] leading-relaxed">
                  {HOME_SECTIONS.academics.body[lang]}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/academics')}
                  className="bg-[#1c1a3c] hover:bg-[#0b0b15] text-white px-8 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                >
                  {HOME_SECTIONS.academics.cta[lang]}
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-[14px] overflow-hidden shadow-xs flex flex-col">
            <div className="h-[200px] sm:h-[220px] w-full overflow-hidden">
              <SchoolPhoto
                src="./images/drive/drive_14vBfVk_XDpb.jpg"
                alt={HOME_SECTIONS.alumni.title[lang]}
                className="w-full h-full"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between text-center">
              <div>
                <h2 className="text-2xl font-semibold text-[#1c1a3c] mb-2">
                  {HOME_SECTIONS.alumni.title[lang]}
                </h2>
                <p className="text-sm sm:text-base text-[#495057] leading-relaxed">
                  {HOME_SECTIONS.alumni.body[lang]}
                </p>
              </div>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/academics')}
                  className="bg-[#1c1a3c] hover:bg-[#0b0b15] text-white px-8 py-2 rounded-full text-sm font-semibold transition-colors cursor-pointer"
                >
                  {HOME_SECTIONS.alumni.cta[lang]}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Compact Admissions Callout */}
      <section className="py-9 bg-[#1c1a3c] text-white text-center">
        <div className="max-w-[1140px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-start">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-1">
              {HOME_SECTIONS.admissions.heading[lang]}
            </h2>
            <p className="text-sm sm:text-base text-[#e4e3e5] font-light max-w-2xl">
              {HOME_SECTIONS.admissions.body[lang]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/about')}
            className="text-white border border-white px-8 py-2 rounded-full text-sm font-semibold hover:bg-white hover:text-[#1c1a3c] transition-colors shrink-0 cursor-pointer"
          >
            {HOME_SECTIONS.admissions.cta[lang]}
          </button>
        </div>
      </section>

      {/* 5. Compact Achievements Highlights Grid (4 Featured Wins + View All Link) */}
      <AchievementsShowcase
        lang={lang}
        compactHome
        onViewAll={() => onNavigate('/achievements')}
      />

      {/* 6. School Principal & Counseling Leadership Spotlight */}
      <section className="py-10 bg-[#f0f0f0] border-t border-slate-200">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'School Leadership & ' : ''}</span>
              {lang === 'en' ? 'Counseling' : 'القيادة المدرسية والإرشاد'}
            </h2>
          </div>

          <div className="max-w-4xl mx-auto bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
            <div className="h-1 bg-[#1c1a3c]" />
            <div className="p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-start">
              <div className="w-32 sm:w-36 aspect-[17/20] rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                <img
                  src={PRINCIPAL_COUNSELING_PROFILE.photo}
                  alt={`${PRINCIPAL_COUNSELING_PROFILE.name[lang]} — ${PRINCIPAL_COUNSELING_PROFILE.title[lang]}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ce1c3c] mb-1">
                  {PRINCIPAL_COUNSELING_PROFILE.title[lang]}
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1c1a3c]">
                  {PRINCIPAL_COUNSELING_PROFILE.name[lang]}
                </h3>
                <p className="text-sm text-[#495057] leading-relaxed mt-2 mb-4">
                  {PRINCIPAL_COUNSELING_PROFILE.roleSummary[lang]}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3 pt-3 border-t border-slate-100">
                  <a
                    href={`mailto:${PRINCIPAL_COUNSELING_PROFILE.email}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#226aa1] hover:underline break-all"
                    dir="ltr"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>{PRINCIPAL_COUNSELING_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onNavigate('/counselor')}
                    className="bg-[#1c1a3c] hover:bg-[#0b0b15] text-white px-6 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Leadership & Counseling Directory' : 'دليل القيادة والإرشاد'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
