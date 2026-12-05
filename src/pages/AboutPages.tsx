import React, { useEffect, useState } from 'react';
import { Building2, ChevronDown, Clock, Facebook, Landmark, Mail, ShieldCheck } from 'lucide-react';
import { SubpageHeader } from '../components/SubpageHeader';
import { SchoolPhoto } from '../components/SchoolMedia';
import {
  ADMIN_LEADERSHIP_TEAM,
  HISTORY_MILESTONES,
  Lang,
  PRINCIPAL_COUNSELING_PROFILE,
  SCHOOL_INFO,
  STAFF_DEPARTMENTS,
  VISION_MISSION,
} from '../data/schoolData';

interface AboutPagesProps {
  lang: Lang;
  focusLeadership?: boolean;
}

export const AboutPages: React.FC<AboutPagesProps> = ({ lang, focusLeadership = false }) => {
  const [openDepts, setOpenDepts] = useState<Record<string, boolean>>({
    leadership: true,
    'media-industrial-arts': true,
    'social-counseling': false,
    'languages-humanities': false,
  });

  const toggleDept = (id: string) => {
    setOpenDepts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const hash = window.location.hash.toLowerCase();
    if (
      focusLeadership ||
      hash.includes('leadership') ||
      hash.includes('counselor') ||
      hash.includes('principal')
    ) {
      window.setTimeout(() => {
        const el = document.getElementById('leadership');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, [focusLeadership]);

  return (
    <div>
      <SubpageHeader
        title={lang === 'en' ? 'About the School' : 'عن المدرسة'}
        subtitle={
          lang === 'en'
            ? 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls · Established 1986'
            : 'مدرسة الشهيد المقدم أحمد حسن رشاد غنيم الثانوية بنات · تأسست عام ١٩٨٦ م'
        }
        imageSrc="./images/drive/drive_14vBfVk_XDpb.jpg"
        imageAlt={SCHOOL_INFO.name[lang]}
      />

      {/* 1. OVERVIEW */}
      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>{lang === 'en' ? 'Overview' : 'نبذة عامة'}</h2>
          </div>

          <p className="text-lg text-center leading-relaxed text-[#343a40] max-w-4xl mx-auto">
            {lang === 'en'
              ? 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls—formerly known as Mansoura New Secondary School for Girls—is located at 28 Al-Hendawi Street off Gehan Street Extension, opposite Mansoura University Stadium in First Mansoura District, Dakahlia. Operating under the West Mansoura Educational Administration, the school serves secondary students across Grades 10–12 with General Secondary coursework, Educational Media programs, and Industrial Arts workshops.'
              : 'تقع مدرسة الشهيد المقدم أحمد حسن رشاد غنيم الثانوية بنات (المعروفة سابقاً بمدرسة المنصورة الثانوية الجديدة بنات) في ٢٨ شارع الهنداوي المتفرع من امتداد شارع جيهان أمام استاد جامعة المنصورة بحي أول المنصورة، وتتبع إدارة غرب المنصورة التعليمية بمديرية التربية والتعليم بالدقهلية. وتُقدم المدرسة منظومة التعليم الثانوي العام عبر الصفوف الثلاثة إلى جانب برامج الإعلام التربوي والمجال الصناعي.'}
          </p>

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-center gap-10 text-center">
            <a
              href={SCHOOL_INFO.moeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-[#1c1a3c] hover:opacity-80 transition-opacity max-w-[240px]"
            >
              <div className="w-16 h-16 rounded-full border border-[#1c1a3c]/25 flex items-center justify-center bg-[#f0f0f0]">
                <Landmark className="w-8 h-8 text-[#1c1a3c]" />
              </div>
              <span className="text-sm font-semibold">{SCHOOL_INFO.ministry[lang]}</span>
            </a>

            <div className="flex flex-col items-center gap-2 text-[#1c1a3c] max-w-[260px]">
              <div className="w-16 h-16 rounded-full border border-[#1c1a3c]/25 flex items-center justify-center bg-[#f0f0f0]">
                <ShieldCheck className="w-8 h-8 text-[#1c1a3c]" />
              </div>
              <span className="text-sm font-semibold">{SCHOOL_INFO.administration[lang]}</span>
            </div>

            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 text-[#1c1a3c] hover:opacity-80 transition-opacity max-w-[240px]"
            >
              <div className="w-16 h-16 rounded-full border border-[#1c1a3c]/25 flex items-center justify-center bg-[#f0f0f0]">
                <Facebook className="w-8 h-8 text-[#3b5998]" />
              </div>
              <span className="text-sm font-semibold">
                {lang === 'en' ? 'Official School Page' : 'الصفحة الرسمية للمدرسة'}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. VISION AND MISSION */}
      <section className="py-14 bg-[#f0f0f0] overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-8 z-10">
              <div className="bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-[15px] shadow-sm">
                <h2 className="text-2xl sm:text-3xl font-semibold uppercase text-[#1c1a3c] mb-4">
                  <span className="font-light">{lang === 'en' ? 'Our ' : ''}</span>
                  {lang === 'en' ? 'Vision' : 'الرؤية'}
                </h2>
                <p className="text-base sm:text-lg text-[#343a40] leading-relaxed">
                  {VISION_MISSION.vision[lang]}
                </p>
              </div>

              <div className="bg-white/90 backdrop-blur-sm p-8 sm:p-10 rounded-[15px] shadow-sm lg:ms-10">
                <h2 className="text-2xl sm:text-3xl font-semibold uppercase text-[#1c1a3c] mb-4">
                  <span className="font-light">{lang === 'en' ? 'Our ' : ''}</span>
                  {lang === 'en' ? 'Mission' : 'الرسالة'}
                </h2>
                <p className="text-base sm:text-lg text-[#343a40] leading-relaxed">
                  {VISION_MISSION.mission[lang]}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <SchoolPhoto
                src="./images/fb/post_1_album_1.jpg"
                alt={SCHOOL_INFO.name[lang]}
                caption={
                  lang === 'en'
                    ? 'Courtyard Banner: "Together We Meet to Rise" · Principal Mrs. Hasnaa Hussein'
                    : 'شعار المدرسة بالفناء: "معاً نلتقي لنرتقي" · مديرة المدرسة أ/ حسناء حسين'
                }
                className="w-full max-w-[360px] h-[210px] rounded-[12px] shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. HISTORY & HERITAGE */}
      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'School ' : ''}</span>
              {lang === 'en' ? 'History & Heritage' : 'تاريخ المدرسة وتخليد الشهيد'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10 max-w-3xl mx-auto">
            <SchoolPhoto
              src="./assets/aistudio/images_6b1d2331.jpg"
              alt={SCHOOL_INFO.name[lang]}
              caption={
                lang === 'en'
                  ? 'Official School Entrance Gate (Established 1406 AH / 1986 AD)'
                  : 'اللافتة الرئيسية لبوابة المدرسة (تأسست عام ١٤٠٦ هـ - ١٩٨٦ م)'
              }
              className="w-full max-w-[340px] mx-auto h-[200px] rounded-[12px]"
            />
            <SchoolPhoto
              src="./images/fb/post_1_album_2.jpg"
              alt={SCHOOL_INFO.name[lang]}
              caption={
                lang === 'en'
                  ? 'Courtyard Mural Honoring Martyr Lt. Col. Ahmed Hassan Ghoneim'
                  : 'جدارية الشهيد المقدم أحمد حسن غنيم بفناء المدرسة مع وكيلات المدرسة'
              }
              className="w-full max-w-[340px] mx-auto h-[200px] rounded-[12px]"
            />
          </div>

          <ul className="stem-timeline max-w-4xl mx-auto">
            {HISTORY_MILESTONES.map((item, idx) => (
              <li
                key={item.year}
                className={`timeline-event ${idx % 2 === 1 ? 'reversed' : ''}`}
              >
                <div className="left-arrow" />
                <h3 className="font-semibold mb-1">{item.title[lang]}</h3>
                <div className="text-xs uppercase tracking-wider opacity-75 mb-3 font-bold tabular-nums">
                  {item.year}
                </div>
                <p className="leading-relaxed text-sm sm:text-base opacity-95">
                  {item.details[lang]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. LEADERSHIP & DEPARTMENTS */}
      <section id="leadership" className="py-12 bg-[#f0f0f0] text-center">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Leadership & ' : ''}</span>
              {lang === 'en' ? 'Departments' : 'القيادة المدرسية والأقسام'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#555] max-w-2xl mx-auto mb-10">
            {lang === 'en'
              ? 'Dedicated school administration, academic counseling leadership, and subject departments working under the West Mansoura Educational Administration.'
              : 'القيادة المدرسية والإرشاد الأكاديمي والأقسام العلمية وأسر الأنشطة العاملة تحت إشراف إدارة غرب المنصورة التعليمية.'}
          </p>

          {/* Official Principal & Student Counseling Executive Card */}
          <div className="max-w-4xl mx-auto mb-10 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden text-start">
            <div className="h-1.5 bg-[#1c1a3c]" />
            <div className="p-6 sm:p-8 flex flex-col md:flex-row items-center md:items-start gap-7">
              <div className="w-44 sm:w-48 aspect-[17/20] rounded-lg overflow-hidden border border-slate-200 shadow-xs bg-slate-100 shrink-0">
                <img
                  src={PRINCIPAL_COUNSELING_PROFILE.photo}
                  alt={`${PRINCIPAL_COUNSELING_PROFILE.name[lang]} — ${PRINCIPAL_COUNSELING_PROFILE.title[lang]}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex-1 min-w-0 text-center md:text-start">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ce1c3c] mb-1">
                  {lang === 'en'
                    ? 'School Leadership & Academic Counseling'
                    : 'القيادة المدرسية والإرشاد الأكاديمي'}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1c1a3c] leading-tight">
                  {PRINCIPAL_COUNSELING_PROFILE.name[lang]}
                </h3>
                <p className="text-sm sm:text-base font-semibold text-[#226aa1] mt-1 mb-4">
                  {PRINCIPAL_COUNSELING_PROFILE.title[lang]}
                </p>

                <p className="text-sm sm:text-[15px] text-[#343a40] leading-relaxed mb-5">
                  {PRINCIPAL_COUNSELING_PROFILE.roleSummary[lang]}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 text-sm">
                  <div className="flex items-start gap-2.5 justify-center md:justify-start">
                    <Mail className="w-4 h-4 text-[#ce1c3c] shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-[#6c757d]">
                        {lang === 'en' ? 'Official Institutional Email' : 'البريد الإلكتروني الرسمي'}
                      </span>
                      <a
                        href={`mailto:${PRINCIPAL_COUNSELING_PROFILE.email}`}
                        className="text-[#1c1a3c] font-semibold hover:text-[#226aa1] hover:underline break-all"
                        dir="ltr"
                      >
                        {PRINCIPAL_COUNSELING_PROFILE.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 justify-center md:justify-start">
                    <Clock className="w-4 h-4 text-[#1c1a3c] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-[#6c757d]">
                        {lang === 'en' ? 'Office Hours' : 'ساعات العمل'}
                      </span>
                      <span className="text-[#343a40]">
                        {PRINCIPAL_COUNSELING_PROFILE.officeHours[lang]}
                      </span>
                    </div>
                  </div>

                  <div className="sm:col-span-2 flex items-start gap-2.5 justify-center md:justify-start">
                    <Building2 className="w-4 h-4 text-[#1c1a3c] shrink-0 mt-0.5" />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-[#6c757d]">
                        {lang === 'en' ? 'Institution & Authority' : 'المدرسة والإدارة التعليمية'}
                      </span>
                      <span className="text-[#343a40]">
                        {SCHOOL_INFO.name[lang]} · {SCHOOL_INFO.administration[lang]}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Administration & Counseling Team Directory Grid */}
          <div className="max-w-5xl mx-auto mb-10 text-start">
            <h3 className="text-lg font-bold uppercase tracking-wide text-[#1c1a3c] mb-4 text-center">
              {lang === 'en'
                ? 'Vice Principals & Counseling Administration'
                : 'هيئة الوكيلات والإرشاد الطلابي'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ADMIN_LEADERSHIP_TEAM.map((member) => (
                <div
                  key={member.id}
                  className="bg-white border border-slate-200 rounded-lg p-5 shadow-xs flex items-start gap-4"
                >
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name[lang]}
                      className="w-14 h-14 rounded-full object-cover object-top border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-[#1c1a3c] text-white font-oswald text-base font-semibold tracking-wider flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h4 className="text-base font-bold text-[#1c1a3c] leading-snug">
                      {member.name[lang]}
                    </h4>
                    <p className="text-xs font-semibold text-[#ce1c3c] mt-0.5">
                      {member.role[lang]}
                    </p>
                    <p className="text-xs text-[#495057] mt-1 leading-relaxed">
                      {member.department[lang]}
                    </p>
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-block text-xs text-[#226aa1] hover:underline mt-1.5 break-all"
                        dir="ltr"
                      >
                        {member.email}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-start max-w-5xl mx-auto">
            {STAFF_DEPARTMENTS.map((dept) => {
              const isOpen = !!openDepts[dept.id];
              return (
                <div key={dept.id} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => toggleDept(dept.id)}
                    aria-expanded={isOpen}
                    className={`w-full px-4 py-3 text-base font-semibold border-2 border-[#1c1a3c] rounded transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                      isOpen
                        ? 'bg-[#1c1a3c] text-white'
                        : 'bg-white text-[#1c1a3c] hover:bg-[#1c1a3c]/5'
                    }`}
                  >
                    <span>{dept.name[lang]}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="p-4 border border-t-0 border-slate-200 bg-white rounded-b">
                      <ul className="space-y-2 text-sm text-[#343a40]">
                        {dept.items[lang].map((item) => (
                          <li key={item} className="leading-snug">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. ADMISSIONS & ELIGIBILITY */}
      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Targeted ' : ''}</span>
              {lang === 'en' ? 'Students & Admissions' : 'القبول والتنسيق'}
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-6 text-[#343a40] leading-relaxed">
            <p className="text-lg">
              {lang === 'en'
                ? 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls welcomes graduating female students from the Preparatory Stage (Grade 9 / Shahaada El-Eidadeya) within the West Mansoura Educational Administration geographic catchment zone.'
                : 'تستقبل المدرسة الطالبات الحاصلات على شهادة إتمام مرحلة التعليم الأساسي (الشهادة الإعدادية) ضمن النطاق الجغرافي لإدارة غرب المنصورة التعليمية بمحافظة الدقهلية.'}
            </p>

            <h3 className="text-lg font-bold uppercase tracking-wide text-[#1c1a3c] pt-2">
              {lang === 'en'
                ? 'Enrollment Criteria (Annually Determined by Dakahlia Governorate)'
                : 'ضوابط التقديم والتنسيق (تُحدد سنوياً بقرار من محافظة الدقهلية)'}
            </h3>

            <ul className="list-disc ps-6 space-y-2 text-base">
              <li>
                {lang === 'en'
                  ? 'Meeting the annual minimum Preparatory Certificate total score announced by Dakahlia Governorate and the Directorate of Education for general secondary enrollment.'
                  : 'الحصول على الحد الأدنى لمجموع تنسيق القبول بالثانوي العام المعلن سنوياً من محافظة الدقهلية ومديرية التربية والتعليم.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Residing within the West Mansoura Educational Administration catchment zone (First Mansoura District, Gehan St. Extension, Al-Hendawi St., University Stadium vicinity, and assigned quarters).'
                  : 'الالتزام بالتوزيع الجغرافي لإدارة غرب المنصورة التعليمية (حي أول المنصورة، امتداد جيهان، شارع الهنداوي والمناطق التابعة).'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Completing official Ministry of Education secondary enrollment documentation.'
                  : 'استيفاء ملف الالتحاق الرسمي وفق تعليمات إدارة التعليم الثانوي بالدقهلية.'}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};
