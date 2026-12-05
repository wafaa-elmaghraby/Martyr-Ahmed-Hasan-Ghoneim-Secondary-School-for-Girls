import React, { useEffect, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Trophy,
  X,
} from 'lucide-react';
import { SchoolPhoto } from './SchoolMedia';
import {
  ACHIEVEMENTS_AND_AWARDS,
  CompetitionLevelKey,
  Lang,
} from '../data/schoolData';

interface AchievementsShowcaseProps {
  lang: Lang;
  onViewAll?: () => void;
  compactHome?: boolean;
}

type LevelFilter = 'all' | 'wins' | CompetitionLevelKey;

export const AchievementsShowcase: React.FC<AchievementsShowcaseProps> = ({
  lang,
  onViewAll,
  compactHome = false,
}) => {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [lightbox, setLightbox] = useState<{
    photos: string[];
    index: number;
    title: string;
    caption: string;
  } | null>(null);

  const filterTabs: { id: LevelFilter; label: { en: string; ar: string } }[] = [
    { id: 'all', label: { en: 'All Records', ar: 'جميع السجلات' } },
    { id: 'wins', label: { en: 'Ranked Awards & Victories', ar: 'الجوائز والمراكز المتقدمة' } },
    { id: 'national', label: { en: 'National & Global', ar: 'الجمهورية والعالم' } },
    { id: 'governorate', label: { en: 'Governorate & Ministry', ar: 'المحافظة والوزارة' } },
    { id: 'administration', label: { en: 'Educational Administration', ar: 'الإدارة التعليمية' } },
    { id: 'school', label: { en: 'School Honors & Projects', ar: 'تكريمات ومشروعات المدرسة' } },
  ];

  const compactHighlights = ACHIEVEMENTS_AND_AWARDS.filter(
    (item) => item.classification === 'victory'
  ).slice(0, 4);

  const filteredItems = compactHome
    ? compactHighlights
    : ACHIEVEMENTS_AND_AWARDS.filter((item) => {
        if (levelFilter === 'all') return true;
        if (levelFilter === 'wins') return item.classification === 'victory';
        return item.levelKey === levelFilter;
      });

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === 'ArrowLeft' && lightbox.photos.length > 1) {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      } else if (e.key === 'ArrowRight' && lightbox.photos.length > 1) {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="achievements-awards" className={compactHome ? 'py-10 bg-white' : 'py-12 bg-white'}>
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="section-head">
          <h2>
            <span>{lang === 'en' ? 'Achievements & ' : ''}</span>
            {lang === 'en' ? 'Awards' : 'الإنجازات والجوائز'}
          </h2>
        </div>

        <p className="text-sm sm:text-base font-light text-[#495057] text-center max-w-2xl mx-auto mb-6 leading-relaxed">
          {compactHome
            ? lang === 'en'
              ? 'Highlighted Republic, Governorate, and International student honors.'
              : 'أبرز المراكز والجوائز المحققة على مستوى العالم والجمهورية والمحافظة.'
            : lang === 'en'
              ? 'Chronological record celebrating our students’ Republic and International honors, Directorate awards, academic seminars, and activities.'
              : 'السجل الزمني لإنجازات طالباتنا وهيئة التدريس على مستوى الجمهورية والعالم والمحافظة.'}
        </p>

        {/* Full view filter tabs */}
        {!compactHome && (
          <div
            className="flex flex-wrap justify-center gap-2 border-b border-slate-200 pb-4 mb-8"
            role="tablist"
          >
            {filterTabs.map((tab) => {
              const active = levelFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLevelFilter(tab.id)}
                  className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1c1a3c] text-white'
                      : 'bg-[#f0f0f0] text-[#343a40] hover:bg-slate-200'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>
        )}

        {/* Compact 2x2 Highlights Grid on HomePage */}
        {compactHome ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-[12px] overflow-hidden shadow-xs flex flex-col sm:flex-row"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      photos: item.photos,
                      index: 0,
                      title: item.competitionName[lang],
                      caption: item.evidenceDescription[lang],
                    })
                  }
                  className="sm:w-44 shrink-0 bg-neutral-100 p-2.5 flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                  aria-label={item.competitionName[lang]}
                >
                  <SchoolPhoto
                    src={item.photos[0]}
                    alt={item.competitionName[lang]}
                    className="w-full h-36 sm:h-40 rounded"
                    imgClassName="w-full h-full object-contain"
                  />
                </button>

                <div className="p-4 sm:p-5 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#226aa1] tabular-nums mb-1">
                    <Trophy className="w-3.5 h-3.5 text-[#ce1c3c]" />
                    <span>{item.dateLabel[lang]}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#1c1a3c] leading-snug mb-1.5">
                    {item.competitionName[lang]}
                  </h3>
                  <p className="text-xs font-semibold text-[#ce1c3c] mb-1">
                    {item.awardPosition[lang]}
                  </p>
                  <p className="text-xs text-[#495057] line-clamp-2">
                    {item.studentOrTeam[lang]}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Two-Column VANDA-Inspired Spotlight Grid on /achievements */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-10">
            {filteredItems.map((item, idx) => {
              const isVictory = item.classification === 'victory';
              const openItemModal = (startIndex = 0) =>
                setLightbox({
                  photos: item.photos,
                  index: startIndex,
                  title: item.competitionName[lang],
                  caption: `${item.awardPosition[lang]} — ${item.studentOrTeam[lang]}\n${item.evidenceDescription[lang]}\n${item.organizingInstitution[lang]}`,
                });

              return (
                <article
                  key={item.id}
                  className="relative flex flex-col sm:flex-row items-center group"
                >
                  {/* Photo Frame */}
                  <button
                    type="button"
                    onClick={() => openItemModal(0)}
                    className="w-full sm:w-[58%] h-[235px] sm:h-[270px] relative rounded-md overflow-hidden shadow-md bg-neutral-900 shrink-0 cursor-pointer text-start"
                    aria-label={item.competitionName[lang]}
                  >
                    <SchoolPhoto
                      src={item.photos[0]}
                      alt={item.competitionName[lang]}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none" />
                    <span className="absolute top-2.5 start-2.5 bg-black/65 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded tabular-nums">
                      #{idx + 1} · {item.dateLabel[lang]}
                    </span>
                    {item.photos.length > 1 && (
                      <span className="absolute bottom-2.5 start-2.5 bg-black/70 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded tabular-nums">
                        {lang === 'en' ? `${item.photos.length} Photos` : `${item.photos.length} صور`}
                      </span>
                    )}
                  </button>

                  {/* Overlapping Uniform Deep Purple-Navy Card */}
                  <div
                    className="w-[92%] sm:w-[54%] relative -mt-10 sm:mt-0 sm:-ms-14 z-10 rounded-md shadow-xl px-5 py-5 sm:py-6 text-white flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-0.5 bg-[#1c1a3c]/95"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-white/85 mb-1.5">
                        <span className="inline-flex items-center gap-1">
                          {isVictory ? (
                            <Trophy className="w-3.5 h-3.5 text-amber-200 shrink-0" />
                          ) : (
                            <Calendar className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                          )}
                          <span className="truncate">{item.competitionLevel[lang]}</span>
                        </span>
                      </div>

                      <h3 className="font-oswald text-lg sm:text-xl font-bold tracking-wide text-white leading-snug line-clamp-2 mb-2">
                        {item.competitionName[lang]}
                      </h3>

                      <p className="text-xs font-bold text-amber-200 leading-snug mb-1.5 line-clamp-2">
                        {item.awardPosition[lang]}
                      </p>

                      <p className="text-xs text-white/95 font-medium leading-snug mb-2 line-clamp-1">
                        {item.studentOrTeam[lang]}
                      </p>

                      <p className="text-xs text-white/85 leading-relaxed line-clamp-2">
                        {item.evidenceDescription[lang]}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between gap-2">
                      {item.photos.length > 1 ? (
                        <div className="flex items-center gap-1.5">
                          {item.photos.slice(1, 4).map((thumb, tIdx) => (
                            <button
                              key={thumb}
                              type="button"
                              onClick={() => openItemModal(tIdx + 1)}
                              className="w-7 h-7 rounded overflow-hidden border border-white/50 hover:border-white cursor-pointer transition-transform hover:scale-105"
                              aria-label={`${item.competitionName[lang]} #${tIdx + 2}`}
                            >
                              <img
                                src={thumb}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-white/75 truncate max-w-[130px]">
                          {item.technologyField[lang]}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => openItemModal(0)}
                        className="text-[11px] font-bold uppercase tracking-wider bg-white/15 hover:bg-white text-white hover:text-[#1c1a3c] px-3 py-1 rounded transition-colors shrink-0 cursor-pointer"
                      >
                        {lang === 'en' ? 'Details' : 'التفاصيل'}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {onViewAll && (
          <div className="mt-8 flex items-center justify-center">
            <button
              type="button"
              onClick={onViewAll}
              className="bg-[#1c1a3c] hover:bg-[#0b0b15] text-white px-8 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer"
            >
              {lang === 'en'
                ? 'Explore All Achievements, Programs & News'
                : 'استعراض كافة الإنجازات والبرامج والأخبار'}
            </button>
          </div>
        )}
      </div>

      {/* Supporting Photo Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div
            className="relative max-w-4xl w-full bg-[#0b0b15] border border-white/15 rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white">
              <div className="text-xs sm:text-sm text-white/85 tabular-nums font-medium">
                {lightbox.index + 1} / {lightbox.photos.length} · {lightbox.title}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="p-1.5 text-white/80 hover:text-white rounded hover:bg-white/10 cursor-pointer"
                aria-label="Close photo"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black flex items-center justify-center min-h-[260px] max-h-[65vh]">
              <img
                src={lightbox.photos[lightbox.index]}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto max-w-full object-contain"
              />
              {lightbox.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index - 1 + prev.photos.length) % prev.photos.length,
                            }
                          : null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/60 hover:bg-black/85 text-white rounded-full cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/60 hover:bg-black/85 text-white rounded-full cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 text-white/90 text-xs sm:text-sm leading-relaxed whitespace-pre-line max-h-[22vh] overflow-y-auto">
              {lightbox.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
