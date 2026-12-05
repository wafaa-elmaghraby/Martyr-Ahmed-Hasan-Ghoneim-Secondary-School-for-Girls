import React from 'react';
import { Facebook, Mail, MapPin, Landmark } from 'lucide-react';
import { RoutePath } from './Navbar';
import { Lang, SCHOOL_INFO } from '../data/schoolData';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, lang }) => {
  const year = new Date().getFullYear();

  const linkBtn = (label: string, path: RoutePath) => (
    <button
      type="button"
      onClick={() => onNavigate(path)}
      className="text-[#676767] hover:text-[#cccccc] transition-colors text-start cursor-pointer"
    >
      {label}
    </button>
  );

  return (
    <footer className="bg-[#0b0b15] py-12 text-sm">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Column 1: Site Map */}
          <div className="md:col-span-4">
            <h4 className="text-[#cccccc] text-xl font-medium mb-5">
              {lang === 'en' ? 'Site Map' : 'خريطة الموقع'}
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2">
              <div className="space-y-2.5 flex flex-col">
                {linkBtn(lang === 'en' ? 'Home' : 'الرئيسية', '/')}
                {linkBtn(lang === 'en' ? 'About' : 'عن المدرسة', '/about')}
                {linkBtn(lang === 'en' ? 'Counseling' : 'القيادة والإرشاد', '/counselor')}
                {linkBtn(lang === 'en' ? 'Campus' : 'الحرم المدرسي', '/campus')}
              </div>
              <div className="space-y-2.5 flex flex-col">
                {linkBtn(lang === 'en' ? 'Academics' : 'الدراسة', '/academics')}
                {linkBtn(lang === 'en' ? 'Achievements' : 'الإنجازات والأنشطة', '/achievements')}
                {linkBtn(lang === 'en' ? 'Contact' : 'تواصل معنا', '/contact')}
              </div>
            </div>
          </div>

          {/* Column 2: Keep In Touch */}
          <div className="md:col-span-3">
            <h4 className="text-[#cccccc] text-xl font-medium mb-5">
              {lang === 'en' ? 'Official Links' : 'روابط رسمية'}
            </h4>
            <ul className="space-y-4 text-base">
              <li>
                <a
                  href={SCHOOL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#676767] hover:text-[#cccccc] transition-colors inline-flex items-center gap-2"
                >
                  <Facebook className="w-4 h-4 shrink-0" />
                  <span>{lang === 'en' ? 'Official Facebook' : 'الصفحة الرسمية على فيسبوك'}</span>
                </a>
              </li>
              <li>
                <a
                  href={SCHOOL_INFO.moeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#676767] hover:text-[#cccccc] transition-colors inline-flex items-center gap-2"
                >
                  <Landmark className="w-4 h-4 shrink-0" />
                  <span>{lang === 'en' ? 'Ministry of Education' : 'وزارة التربية والتعليم'}</span>
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-[#676767] hover:text-[#cccccc] transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{lang === 'en' ? 'Contact Form' : 'تواصل معنا'}</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: About Us */}
          <div className="md:col-span-5">
            <h4 className="text-[#cccccc] text-xl font-medium mb-5">
              {lang === 'en' ? 'About Us' : 'عن المدرسة'}
            </h4>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <img
                src="./assets/aistudio/845c81bd-6339-4b72-ab2b-07b64d18b64c_61abf883.png"
                alt={SCHOOL_INFO.name[lang]}
                className="w-28 sm:w-32 h-auto object-contain shrink-0"
              />
              <div>
                <h5 className="text-white text-lg font-medium mb-0.5">
                  {SCHOOL_INFO.shortBrandTitle[lang]}
                </h5>
                <p dir="rtl" className="text-xs font-light text-[#e4e3e5] mb-3">
                  {SCHOOL_INFO.shortBrandSubtitle[lang]}
                </p>
                <p className="text-[#676767] leading-relaxed mb-4">
                  {lang === 'en'
                    ? 'A distinguished Egyptian public secondary school for girls (formerly Mansoura New Secondary School for Girls) under the West Mansoura Educational Administration, Dakahlia Governorate.'
                    : 'مدرسة ثانوية حكومية متميزة للبنات (المعروفة سابقاً بالمنصورة الثانوية الجديدة بنات)، تابعة لإدارة غرب المنصورة التعليمية بمديرية التربية والتعليم بمحافظة الدقهلية.'}
                </p>
                <a
                  href={SCHOOL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#676767] hover:text-[#cccccc] transition-colors inline-flex items-start gap-2"
                >
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{SCHOOL_INFO.shortAddress[lang]}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-t border-[#aaaaaa]/40 my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[#cccccc] text-xs">
          <p className="tabular-nums">
            {lang === 'en'
              ? `Copyright © ${year} ${SCHOOL_INFO.shortBrandTitle.en}. All Rights Reserved.`
              : `جميع الحقوق محفوظة © ${year} ${SCHOOL_INFO.name.ar}.`}
          </p>
          <p>{SCHOOL_INFO.administration[lang]}</p>
        </div>
      </div>
    </footer>
  );
};
