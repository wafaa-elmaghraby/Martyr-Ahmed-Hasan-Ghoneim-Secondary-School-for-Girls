import React from 'react';
import { Facebook, ExternalLink } from 'lucide-react';
import { AchievementsShowcase } from '../components/AchievementsShowcase';
import { SubpageHeader } from '../components/SubpageHeader';
import { SchoolPhoto } from '../components/SchoolMedia';
import {
  EVENTS_DATA,
  Lang,
  PROGRAMS_DATA,
  SCHOOL_ANNOUNCEMENTS,
  SCHOOL_INFO,
  TEAMS_DATA,
} from '../data/schoolData';

interface ExtracurricularPagesProps {
  lang: Lang;
}

export const ExtracurricularPages: React.FC<ExtracurricularPagesProps> = ({ lang }) => {
  return (
    <div>
      <SubpageHeader
        title={lang === 'en' ? 'Achievements, Programs & News' : 'الإنجازات والبرامج والأنشطة'}
        subtitle={
          lang === 'en'
            ? 'Republic & International honors, student leadership programs, academic teams, and school announcements'
            : 'الجوائز الجمهورية والدولية والمبادرات والفرق الطلابية وأحدث فعاليات المدرسة'
        }
        imageSrc="./images/drive/drive_1oB9sIk-IH1f.jpg"
        imageAlt={lang === 'en' ? 'Achievements & Programs' : 'الإنجازات والبرامج'}
      />

      {/* 1. National & Global Honors Spotlight */}
      <section className="py-12 bg-[#1c1a3c] my-10 text-white overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'National & Global ' : ''}</span>
              {lang === 'en' ? 'Honors Spotlight' : 'حصاد التفوق والريادة'}
            </h2>
          </div>

          <div className="relative flex flex-col md:flex-row items-center mt-6">
            <div className="w-full md:w-2/3 h-[340px] sm:h-[400px] relative">
              <SchoolPhoto
                src="./images/drive/drive_1QQlSUQCUVv_.jpg"
                alt={
                  lang === 'en'
                    ? 'VANDA National Junior Science Olympiad 2025 Gold Award Certificate'
                    : 'شهادة الميدالية الذهبية بأولمبياد فاندا ٢٠٢٥'
                }
                caption={
                  lang === 'en'
                    ? 'VANDA 2025 Gold Award · Wafaa Amr Elmaghraby · 1st Place Republic & 11th Worldwide'
                    : 'الميدالية الذهبية في أولمبياد فاندا للعلوم ٢٠٢٥ · وفاء عمرو المغربي · الأول جمهوري والحادي عشر عالمياً'
                }
                className="w-full h-full"
              />
              <div className="absolute inset-0 bg-[#1c1a3c]/15 pointer-events-none" />
            </div>

            <div className="w-[92%] md:w-[44%] bg-[#ce1c3c]/95 px-7 py-10 sm:py-14 relative -mt-12 md:mt-0 md:top-10 md:-ms-24 z-10 shadow-md">
              <h2 className="font-oswald text-3xl sm:text-4xl font-bold tracking-wide text-white">
                {lang === 'en' ? '1st Republic & 11th World' : 'الأول جمهوري والحادي عشر عالمياً'}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-white/95 leading-relaxed">
                {lang === 'en'
                  ? 'Led by Gold Award winner Wafaa Amr Elmaghraby in VANDA Science Olympiad 2025 (1st Republic, 11th Worldwide), Iman El-Sherbiny in Students Union Leaders (1st Republic), Yasmine Ashraf in Powerlifting (1st Republic Gold), Governorate Intellectual Forum & Monodrama honors, and Grade 10 TOFAS / QUREO Programming & AI.'
                  : 'يتصدر سجل الشرف تتويج الطالبة وفاء عمرو المغربي بالميدالية الذهبية بأولمبياد فاندا ٢٠٢٥ (الأول جمهوري والحادي عشر عالمياً)، وإيمان الشربيني بالمركز الأول جمهوري بقادة مدارس الجمهورية، وياسمين أشرف بذهبية القوة البدنية، ومراكز أولى وثانية بالمحافظة.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Chronological Achievements & Awards */}
      <AchievementsShowcase lang={lang} />

      {/* 3. Initiatives & Programs */}
      <section className="py-12 bg-[#f0f0f0]">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Key ' : ''}</span>
              {lang === 'en' ? 'Initiatives & Programs' : 'المبادرات والبرامج التربوية'}
            </h2>
          </div>

          <ul className="stem-timeline max-w-4xl mx-auto">
            {PROGRAMS_DATA.map((item, idx) => (
              <li
                key={item.title.en}
                className={`timeline-event ${idx % 2 === 1 ? 'reversed' : ''}`}
              >
                <div className="left-arrow" />
                <h3 className="font-semibold mb-1">{item.title[lang]}</h3>
                <div className="text-xs uppercase tracking-wider opacity-75 mb-3 font-semibold tabular-nums">
                  {item.period[lang]}
                </div>
                <p className="text-sm sm:text-base leading-relaxed opacity-95">
                  {item.description[lang]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Teams and Clubs */}
      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Student ' : ''}</span>
              {lang === 'en' ? 'Teams & Clubs' : 'الفرق والأنشطة الطلابية'}
            </h2>
          </div>

          <ul className="stem-timeline max-w-4xl mx-auto">
            {TEAMS_DATA.map((item, idx) => (
              <li
                key={item.title.en}
                className={`timeline-event ${idx % 2 === 1 ? 'reversed' : ''}`}
              >
                <div className="left-arrow" />
                <h3 className="font-semibold mb-2">{item.title[lang]}</h3>
                <p className="text-sm sm:text-base leading-relaxed opacity-95">
                  {item.description[lang]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. School News & Upcoming Events */}
      <section className="py-12 bg-[#f0f0f0]">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'School ' : ''}</span>
              {lang === 'en' ? 'News & Events' : 'أخبار المدرسة والفعاليات'}
            </h2>
          </div>

          <div className="space-y-8 max-w-4xl mx-auto mb-12">
            {SCHOOL_ANNOUNCEMENTS.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-[12px] border border-slate-200 p-6 sm:p-8 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#226aa1] tabular-nums">
                    {post.date} · {SCHOOL_INFO.shortBrandTitle[lang]}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#1c1a3c] mb-3">{post.title[lang]}</h3>
                <p className="text-sm sm:text-base text-[#343a40] leading-relaxed mb-5">
                  {post.message[lang]}
                </p>

                {post.photos.length > 0 && (
                  <div
                    className={`grid gap-3 ${
                      post.photos.length > 1
                        ? 'grid-cols-2 sm:grid-cols-4'
                        : 'grid-cols-1 max-w-[260px]'
                    }`}
                  >
                    {post.photos.map((photoSrc, i) => (
                      <div
                        key={photoSrc}
                        className="h-[140px] rounded overflow-hidden bg-black/5 border border-slate-200"
                      >
                        <SchoolPhoto
                          src={photoSrc}
                          alt={`${post.title[lang]} #${i + 1}`}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-contain"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <ul className="stem-timeline max-w-4xl mx-auto">
            {EVENTS_DATA.map((item, idx) => (
              <li
                key={item.title.en}
                className={`timeline-event ${idx % 2 === 1 ? 'reversed' : ''}`}
              >
                <div className="left-arrow" />
                <h3 className="font-semibold mb-1">{item.title[lang]}</h3>
                <div className="text-xs uppercase tracking-wider opacity-75 mb-3 font-semibold tabular-nums">
                  {item.date[lang]}
                </div>
                <p className="text-sm sm:text-base leading-relaxed opacity-95">
                  {item.description[lang]}
                </p>
              </li>
            ))}
          </ul>

          <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-bold text-[#1c1a3c] text-lg">
                {lang === 'en'
                  ? 'Follow Official School Updates on Facebook'
                  : 'تابع أخبار وتحديثات المدرسة على الصفحة الرسمية'}
              </h4>
              <p className="text-sm text-[#495057] mt-1">{SCHOOL_INFO.administration[lang]}</p>
            </div>
            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1c1a3c] hover:bg-[#0b0b15] text-white px-6 py-2.5 rounded-full text-sm font-semibold shrink-0 transition-colors"
            >
              <Facebook className="w-4 h-4" />
              <span>{lang === 'en' ? 'Official Page' : 'صفحة فيسبوك الرسمية'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
