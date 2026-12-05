import React, { useState } from 'react';
import { MapPin, ExternalLink, Facebook } from 'lucide-react';
import { SubpageHeader } from '../components/SubpageHeader';
import { SchoolPhoto } from '../components/SchoolMedia';
import { CAMPUS_MOMENTS, Lang, SCHOOL_INFO } from '../data/schoolData';

interface CampusPageProps {
  lang: Lang;
}

type CampusTab = 'building' | 'classrooms' | 'labs' | 'location';

export const CampusPage: React.FC<CampusPageProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<CampusTab>('building');

  const tabs: { id: CampusTab; label: { en: string; ar: string } }[] = [
    { id: 'building', label: { en: 'School Building & Mural', ar: 'المبنى وجدارية الشهيد' } },
    { id: 'classrooms', label: { en: 'Courtyard & Broadcasts', ar: 'الفناء والإذاعة المدرسية' } },
    { id: 'labs', label: { en: 'Digital & Industrial Arts', ar: 'التكنولوجيا والمجال الصناعي' } },
    { id: 'location', label: { en: 'Location & Map', ar: 'الموقع والخريطة' } },
  ];

  return (
    <div>
      <SubpageHeader
        title={lang === 'en' ? 'Campus and Community' : 'الحرم المدرسي والمجتمع'}
        subtitle={
          lang === 'en'
            ? '28 Al-Hendawi Street, off Gehan Street Extension opposite Mansoura University Stadium'
            : '٢٨ شارع الهنداوي المتفرع من امتداد شارع جيهان أمام استاد جامعة المنصورة'
        }
        imageSrc="./images/drive/drive_195fKQe7mxoj.jpg"
        imageAlt={SCHOOL_INFO.name[lang]}
      />

      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>{lang === 'en' ? 'Campus' : 'الحرم المدرسي'}</h2>
          </div>

          <h4 className="font-oswald text-xl sm:text-2xl text-[#226aa1] mb-6 leading-snug">
            {lang === 'en'
              ? 'Located in First Mansoura District under the West Mansoura Educational Administration, our campus features an open-air turf stage courtyard, Vision & Mission mural, smartboard classrooms, and digital exam infrastructure:'
              : 'تقع المدرسة بحي أول المنصورة تحت إشراف إدارة غرب المنصورة التعليمية، وتضم فناءً مدرسياً مجهزاً بمسرح للإذاعة والأنشطة ولوحة الرؤية والرسالة وجدارية الشهيد وفصولاً ذكية:'}
          </h4>

          <div className="flex flex-wrap border-b border-slate-300 mb-6" role="tablist">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-2.5 text-sm sm:text-base font-medium rounded-t border border-b-0 -mb-px transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1c1a3c] border-slate-300 font-semibold'
                      : 'bg-transparent text-[#495057] border-transparent hover:text-[#1c1a3c]'
                  }`}
                >
                  {tab.label[lang]}
                </button>
              );
            })}
          </div>

          {activeTab === 'building' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-8 text-base sm:text-lg text-[#343a40] leading-relaxed space-y-4">
                <p>
                  {lang === 'en'
                    ? 'The main building overlooks a sunlit central courtyard bordered by manicured greenery, Egyptian flags, and the sculpted "School Vision & School Mission" open-book monument.'
                    : 'تطل واجهة المبنى الرئيسي على الفناء الفسيح الذي تتوسطه لوحة الرؤية والرسالة المصممة على هيئة كتاب مفتوح وأعلام الجمهورية.'}
                </p>
                <p>
                  {lang === 'en'
                    ? 'Inside the courtyard stands a prominent commemorative mural honoring Martyr Lt. Col. Ahmed Hassan Rashad Ghoneim alongside the school motto: "Together We Meet to Rise".'
                    : 'كما يحتضن الفناء جدارية تذكارية مهيبة تخليداً لاسم الشهيد المقدم أحمد حسن رشاد غنيم، وشعار المدرسة الدائم: "معاً نلتقي لنرتقي".'}
                </p>
              </div>
              <div className="md:col-span-4 flex justify-center">
                <SchoolPhoto
                  src="./images/fb/cover.jpg"
                  alt={SCHOOL_INFO.name[lang]}
                  caption={lang === 'en' ? 'School Facade & Courtyard' : 'واجهة المدرسة والفناء'}
                  className="w-full max-w-[290px] h-[200px] rounded"
                />
              </div>
            </div>
          )}

          {activeTab === 'classrooms' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-8 text-base sm:text-lg text-[#343a40] leading-relaxed space-y-4">
                <p>
                  {lang === 'en'
                    ? 'Each morning, the green turf courtyard stage hosts daily student assembly broadcasts prepared by the Educational Media Team, attended by School Principal Mrs. Hasnaa Hussein and Vice Principals Mrs. Hweidy Halim, Mrs. Iman Mostafa, and Mrs. Gilan El-Selkawy.'
                    : 'يشهد مسرح الفناء المدرسي يومياً فقرات الإذاعة المدرسية الصباحية من إعداد أسرة الإعلام التربوي برئاسة الأستاذة نجلاء الدسوقي وبحضور مديرة المدرسة الأستاذة حسناء حسين والوكيلات.'}
                </p>
                <p>
                  {lang === 'en'
                    ? 'Across Grades 10, 11, and 12, classrooms support the Egyptian Ministry of Education digital tablet curriculum and secondary learning tracks.'
                    : 'وتدعم الفصول الدراسية بالصفوف الثلاثة منظومة التعليم الثانوي الحديثة والسبورات التفاعلية والتابلت التعليمي.'}
                </p>
              </div>
              <div className="md:col-span-4 flex justify-center">
                <SchoolPhoto
                  src="./images/fb/post_1_album_1.jpg"
                  alt={lang === 'en' ? 'Morning Courtyard Broadcast' : 'طابور الصباح والإذاعة'}
                  caption={lang === 'en' ? 'Morning Assembly · Dec 3, 2026' : 'طابور الصباح · ٣ ديسمبر ٢٠٢٦'}
                  className="w-full max-w-[290px] h-[185px] rounded"
                />
              </div>
            </div>
          )}

          {activeTab === 'labs' && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-8 text-base sm:text-lg text-[#343a40] leading-relaxed space-y-4">
                <p>
                  {lang === 'en'
                    ? 'The campus hosts Grade 10 digital TOFAS / QUREO Programming and Artificial Intelligence assessments inside the school network, alongside science laboratories and Industrial Arts workshops where students craft intricate fretwork ("Fan Al-Arket") woodwork supervised by Senior Teacher Mrs. Nagwa Saber.'
                    : 'تحتضن معامل المدرسة اختبارات مادة البرمجة والذكاء الاصطناعي (TOFAS) عبر منصة QUREO لطلاب الصف الأول الثانوي، إلى جانب معامل العلوم وقاعات المجال الصناعي التي تبدع فيها الطالبات أعمال فن الأركت الخشبية بإشراف الأستاذة نجوى صابر.'}
                </p>
              </div>
              <div className="md:col-span-4 flex justify-center">
                <SchoolPhoto
                  src="./images/fb/post_1_album_4.jpg"
                  alt={lang === 'en' ? 'Industrial Arts Woodcraft' : 'أعمال فن الأركت بالمجال الصناعي'}
                  caption={lang === 'en' ? 'Industrial Arts · Dec 3, 2026' : 'فن الأركت · ٣ ديسمبر ٢٠٢٦'}
                  className="w-full max-w-[290px] h-[185px] rounded"
                />
              </div>
            </div>
          )}

          {activeTab === 'location' && (
            <div className="space-y-6">
              <div className="bg-[#f0f0f0] p-6 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#1c1a3c] shrink-0 mt-1" />
                  <div>
                    <h5 className="font-bold text-[#1c1a3c]">{SCHOOL_INFO.name[lang]}</h5>
                    <p className="text-sm text-[#495057]">{SCHOOL_INFO.address[lang]}</p>
                    <p className="text-xs text-[#6c757d] mt-1">{SCHOOL_INFO.administration[lang]}</p>
                  </div>
                </div>
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1c1a3c] hover:bg-[#0b0b15] text-white px-5 py-2 rounded-full text-sm font-semibold shrink-0 transition-colors"
                >
                  <span>{lang === 'en' ? 'Open in Google Maps' : 'فتح في خرائط جوجل'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <div className="w-full h-[360px] rounded overflow-hidden border border-slate-200">
                <iframe
                  title="Martyr Ahmed Hassan Ghoneim Secondary School for Girls Map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=31.346%2C31.036%2C31.366%2C31.048&layer=mapnik&marker=31.0419%2C31.3568"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          )}

          {/* Contextual Campus Photography Embedded Directly on the Campus Page */}
          <div className="mt-14 pt-6 border-t border-slate-200">
            <div className="section-head">
              <h2>
                <span>{lang === 'en' ? 'Campus ' : ''}</span>
                {lang === 'en' ? 'Life & Facilities' : 'الحياة المدرسية والمرافق'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
              {CAMPUS_MOMENTS.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#f8f9fa] border border-slate-200 rounded-[12px] overflow-hidden shadow-xs"
                >
                  <div className="h-[165px] w-full overflow-hidden bg-neutral-100">
                    <SchoolPhoto
                      src={item.src}
                      alt={item.title[lang]}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#1c1a3c] leading-snug mb-1.5">
                      {item.title[lang]}
                    </h3>
                    <p className="text-xs text-[#495057] leading-relaxed">
                      {item.caption[lang]}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Section */}
          <div className="mt-14 pt-6">
            <div className="section-head">
              <h2>{lang === 'en' ? 'Community' : 'المجتمع المدرسي'}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
              <div className="bg-[#f0f0f0] p-7 rounded">
                <h3 className="font-oswald text-2xl text-[#226aa1] mb-3">
                  {lang === 'en' ? 'Student Body' : 'طالبات المدرسة'}
                </h3>
                <p className="text-[#343a40] leading-relaxed">
                  {lang === 'en'
                    ? 'Bringing together dedicated students across the West Mansoura Educational Administration, the student community is known for academic mentorship, nationwide Thanaweya Amma leadership, and prize-winning cultural teams.'
                    : 'تجمع المدرسة نخبة من طالبات إدارة غرب المنصورة التعليمية في بيئة متعاونة تثمر سنوياً عن أوائل الجمهورية وبطلات المسابقات الأدبية والعلمية.'}
                </p>
              </div>
              <div className="bg-[#f0f0f0] p-7 rounded">
                <h3 className="font-oswald text-2xl text-[#226aa1] mb-3">
                  {lang === 'en' ? 'School Life & Announcements' : 'الحياة المدرسية والإعلانات'}
                </h3>
                <p className="text-[#343a40] leading-relaxed mb-4">
                  {lang === 'en'
                    ? 'Daily morning broadcast highlights, TOFAS/QUREO testing schedules, and celebration updates are shared regularly with students and parents.'
                    : 'يتم الإعلان دورياً عن برامج الإذاعة المدرسية وجداول اختبارات TOFAS وأخبار الأنشطة والتكريمات.'}
                </p>
                <a
                  href={SCHOOL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#1c1a3c] font-semibold hover:underline"
                >
                  <Facebook className="w-4 h-4 text-[#3b5998]" />
                  <span>{lang === 'en' ? 'Official School Page' : 'زيارة الصفحة الرسمية على فيسبوك'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
