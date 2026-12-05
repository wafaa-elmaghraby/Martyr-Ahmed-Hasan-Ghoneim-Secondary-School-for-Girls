import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  FlaskConical,
  GraduationCap,
  School,
  Users,
} from 'lucide-react';
import { SubpageHeader } from '../components/SubpageHeader';
import { SchoolPhoto } from '../components/SchoolMedia';
import {
  ACADEMIC_SKILLS,
  ALUMNI_FACULTIES,
  ASSESSMENT_SYSTEM,
  Lang,
  SCHOOL_INFO,
  SCHOOL_PROFILE_HIGHLIGHTS,
  SECONDARY_COURSES,
} from '../data/schoolData';

interface AcademicsPageProps {
  lang: Lang;
}

export const AcademicsPage: React.FC<AcademicsPageProps> = ({ lang }) => {
  const icons = [BookOpen, Users];
  const [expandedId, setExpandedId] = useState<string>('med');

  const profileIcon = (type: 'school' | 'curriculum' | 'students' | 'ratio') => {
    if (type === 'school') return Building2;
    if (type === 'curriculum') return BookOpen;
    if (type === 'students') return Users;
    return School;
  };

  return (
    <div>
      <SubpageHeader
        title={lang === 'en' ? 'Academics & Tracks' : 'النظام الأكاديمي والمسارات'}
        subtitle={
          lang === 'en'
            ? 'Egyptian General Secondary Certificate (Thanaweya Amma) Curriculum & University Tracks'
            : 'منظومة التعليم الثانوي العام المصرية والمسارات الجامعية'
        }
        imageSrc="./images/drive/drive_17sHBWj3Yz9a.jpg"
        imageAlt={SCHOOL_INFO.name[lang]}
      />

      {/* Intro */}
      <section className="py-10 bg-white text-center">
        <div className="max-w-[1140px] mx-auto px-4">
          <p className="text-lg sm:text-xl font-light text-[#495057] max-w-4xl mx-auto leading-relaxed">
            {lang === 'en'
              ? `${SCHOOL_INFO.name.en} follows the Egyptian Ministry of Education Thanaweya Amma national curriculum across Grades 10–12, uniting rigorous scientific and literary instruction with individualized faculty support.`
              : `تُطبق ${SCHOOL_INFO.name.ar} المناهج الرسمية لوزارة التربية والتعليم والتعليم الفني لمرحلة الثانوية العامة عبر الصفوف الثلاثة، مع الجمع بين التميز العلمي والأدبي والرعاية التربوية الفردية.`}
          </p>
        </div>
      </section>

      {/* School Academic Profile Highlights (Adapted without Gamal Abdel Nasser) */}
      <section className="py-12 bg-[#f0f0f0]">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Academic ' : ''}</span>
              {lang === 'en' ? 'School Profile' : 'الملف الأكاديمي للمدرسة'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {SCHOOL_PROFILE_HIGHLIGHTS.map((item) => {
              const Icon = profileIcon(item.icon);
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-[12px] p-6 sm:p-8 shadow-xs flex flex-col gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-[#1c1a3c] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-[#1c1a3c]">
                      {item.title[lang]}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#343a40] leading-relaxed">
                    {item.body[lang]}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Academic Pillars + Featured Projects */}
      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Academic ' : ''}</span>
              {lang === 'en' ? 'Pillars & Student Work' : 'ركائز الدراسة والمشروعات الطلابية'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 mb-10 text-center">
            {ACADEMIC_SKILLS.map((skill, idx) => {
              const Icon = icons[idx] || FlaskConical;
              return (
                <div
                  key={skill.title.en}
                  className="bg-[#f8f9fa] border border-slate-200 rounded-[10px] p-8 flex flex-col items-center justify-start shadow-xs"
                >
                  <div className="w-[60px] h-[60px] border border-[#1c1a3c] rounded-full flex items-center justify-center mb-4 text-[#1c1a3c]">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#1c1a3c] mb-3">
                    {skill.title[lang]}
                  </h3>
                  <p className="text-sm sm:text-base text-[#495057] leading-relaxed">
                    {skill.description[lang]}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#f8f9fa] border border-slate-200 rounded-[12px] overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <SchoolPhoto
                  src="./images/drive/drive_17sHBWj3Yz9a.jpg"
                  alt={lang === 'en' ? 'The English World Museum Magazine' : 'مجلة عالم الإنجليزية'}
                  className="w-full h-full"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-[#1c1a3c] mb-2">
                  {lang === 'en'
                    ? 'Class 1/6 Creative English Magazine'
                    : 'مشروع مجلة اللغة الإنجليزية — فصل ١/٦'}
                </h3>
                <p className="text-sm text-[#495057] leading-relaxed">
                  {lang === 'en'
                    ? 'Students presenting "The English World Museum" interactive board with Principal Mrs. Hasnaa Hussein, Supervisor Mr. Mohamed El-Sawy, and Mrs. Suzan Abdel Fattah.'
                    : 'عرض طالبات فصل ١/٦ لمجلة متحف عالم الإنجليزية بحضور مديرة المدرسة وموجه اللغة الإنجليزية أ/ محمد السوي وأ/ سوزان عبد الفتاح.'}
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-slate-200 rounded-[12px] overflow-hidden p-5 flex flex-col items-center text-center">
              <div className="w-full max-w-[320px] h-[200px] overflow-hidden rounded-lg mb-4">
                <SchoolPhoto
                  src="./images/fb/post_1_album_4.jpg"
                  alt={lang === 'en' ? 'Industrial Arts Woodcraft' : 'مشغولات فن الأركت'}
                  className="w-full h-full"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1c1a3c] mb-2">
                  {lang === 'en'
                    ? 'Industrial Arts & Fretwork Woodcraft Showcase'
                    : 'المجال الصناعي ومشغولات فن الأركت'}
                </h3>
                <p className="text-sm text-[#495057] leading-relaxed">
                  {lang === 'en'
                    ? 'Handcrafted wooden lamps and decorative models supervised by Senior Industrial Arts Teacher Mrs. Nagwa Saber alongside school leadership.'
                    : 'نماذج وأعمال فن الأركت الخشبية بإشراف الأستاذة نجوى صابر معلم كبير مجال صناعي وبمشاركة وكيلات المدرسة.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses & Assessment System Tables */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Courses and ' : ''}</span>
              {lang === 'en' ? 'Assessment System' : 'المقررات ونظام التقييم'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
            <div>
              <h3 className="text-xl font-bold uppercase text-[#1c1a3c] mb-3">
                {lang === 'en' ? 'Courses' : 'المواد الدراسية'}
              </h3>
              <p className="text-sm sm:text-base text-[#495057] leading-relaxed mb-4">
                {lang === 'en'
                  ? 'Core and track subjects taught across Grades 10, 11, and 12 under the Egyptian Ministry of Education Thanaweya Amma curriculum.'
                  : 'قائمة المواد الدراسية الأساسية والتخصصية المعتمدة من وزارة التربية والتعليم بالمرحلة الثانوية العامة.'}
              </p>
              <div className="overflow-x-auto">
                <table className="content-table">
                  <thead>
                    <tr>
                      <th>{lang === 'en' ? 'COURSE' : 'المادة'}</th>
                      <th>{lang === 'en' ? 'TRACK' : 'المسار'}</th>
                      <th>{lang === 'en' ? 'GRADES' : 'الصفوف'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SECONDARY_COURSES.map((row) => (
                      <tr key={row.course.en}>
                        <td>{row.course[lang]}</td>
                        <td>{row.track[lang]}</td>
                        <td className="tabular-nums">{row.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold uppercase text-[#1c1a3c] mb-3">
                {lang === 'en' ? 'Assessment System' : 'نظام التقييم والامتحانات'}
              </h3>
              <p className="text-sm sm:text-base text-[#495057] leading-relaxed mb-4">
                {lang === 'en'
                  ? 'Student progress is evaluated through Ministry semester exams, monthly continuous evaluations, and unified Grade 12 national Thanaweya Amma examinations.'
                  : 'يتم تقييم الطالبات من خلال اختبارات الفصلين الدراسيين، والتقييمات الشهرية، والامتحانات القومية الموحدة لشهادة الثانوية العامة.'}
              </p>
              <div className="overflow-x-auto">
                <table className="content-table">
                  <thead>
                    <tr>
                      <th>{lang === 'en' ? 'COMPONENT' : 'البند'}</th>
                      <th>{lang === 'en' ? 'SCOPE' : 'النطاق'}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ASSESSMENT_SYSTEM.map((row) => (
                      <tr key={row.component.en}>
                        <td>{row.component[lang]}</td>
                        <td>{row.scope[lang]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* University Destinations & Graduates Tracks */}
      <section className="py-12 bg-[#f0f0f0] text-center border-t border-slate-200">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>
              <span>{lang === 'en' ? 'Graduates & University ' : ''}</span>
              {lang === 'en' ? 'Tracks' : 'الخريجات والمسارات الجامعية'}
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#555] max-w-3xl mx-auto mb-10">
            {lang === 'en'
              ? `Select any university faculty sector below to review how ${SCHOOL_INFO.name.en} students transition from Grade 10–12 study tracks.`
              : `اضغط على أي قطاع جامعي أدناه لاستعراض المسارات الجامعية المرتبطة بالشعب الدراسية في ${SCHOOL_INFO.name.ar}.`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALUMNI_FACULTIES.map((fac) => {
              const isOpen = expandedId === fac.id;
              return (
                <div
                  key={fac.id}
                  className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-xs transition-shadow hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : fac.id)}
                    aria-expanded={isOpen}
                    className="w-full p-5 flex flex-col items-center gap-2 cursor-pointer text-center hover:bg-slate-50 transition-colors"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#1c1a3c] text-white flex items-center justify-center font-oswald text-lg tracking-wider">
                      {fac.code}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1c1a3c] mt-1">
                      {fac.name[lang]}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#1c1a3c] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-sm text-[#495057] leading-relaxed border-t border-slate-100 bg-[#f8f9fa]">
                      {fac.note[lang]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10 text-center">
            <div className="bg-white rounded-md overflow-hidden shadow-sm p-6 flex flex-col items-center">
              <div className="w-44 h-44 rounded-lg overflow-hidden mb-4 border border-slate-200">
                <SchoolPhoto
                  src="./images/fb/logo.jpg"
                  alt={lang === 'en' ? 'Graduation & Honors Ceremony' : 'حفل تخرج وتكريم الطالبات'}
                  className="w-full h-full"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-[#1c1a3c] font-bold text-sm uppercase tracking-wide mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>
                    {lang === 'en'
                      ? 'Graduation & Honors Ceremony'
                      : 'حفل تكريم وتخرج طالبات المدرسة'}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#343a40] leading-relaxed">
                  {lang === 'en'
                    ? 'Graduating students in caps and gowns celebrating their achievements alongside faculty beneath the official school welcome banner.'
                    : 'طالبات المدرسة بأرواب التخرج مع هيئة التدريس في احتفالية التكريم السنوية بفناء المدرسة.'}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-md overflow-hidden shadow-sm p-6 flex flex-col items-center">
              <div className="w-full max-w-[320px] h-44 rounded-lg overflow-hidden mb-4 border border-slate-200">
                <SchoolPhoto
                  src="./images/fb/post_1_album_3.jpg"
                  alt={lang === 'en' ? 'Educational Media & Student Activities' : 'الإعلام التربوي والأنشطة'}
                  className="w-full h-full"
                />
              </div>
              <div>
                <div className="inline-flex items-center gap-2 text-[#1c1a3c] font-bold text-sm uppercase tracking-wide mb-2">
                  <Award className="w-4 h-4" />
                  <span>
                    {lang === 'en'
                      ? 'Educational Media & Student Leadership'
                      : 'الإعلام التربوي والأنشطة الطلابية'}
                  </span>
                </div>
                <p className="text-sm sm:text-base text-[#343a40] leading-relaxed">
                  {lang === 'en'
                    ? 'Students actively participate in the Educational Media Team (headed by Mrs. Naglaa El-Desouky), Industrial Arts woodcraft displays (supervised by Mrs. Nagwa Saber), and national academic competitions.'
                    : 'تشارك الطالبات بفاعلية في برامج أسرة الإعلام التربوي (رئيس القسم أ/ نجلاء الدسوقي)، وأعمال المجال الصناعي وفن الأركت (بإشراف أ/ نجوى صابر)، والمسابقات العلمية والثقافية.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
