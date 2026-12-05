import React, { useState } from 'react';
import { CheckCircle2, Facebook, Landmark, Mail, MapPin } from 'lucide-react';
import { SubpageHeader } from '../components/SubpageHeader';
import { Lang, PRINCIPAL_COUNSELING_PROFILE, SCHOOL_INFO } from '../data/schoolData';

interface ContactPageProps {
  lang: Lang;
}

export const ContactPage: React.FC<ContactPageProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      setError(
        lang === 'en'
          ? 'Please complete all required fields before sending.'
          : 'يرجى استيفاء جميع الحقول المطلوبة قبل الإرسال.'
      );
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(
        lang === 'en'
          ? 'Please enter a valid email address.'
          : 'يرجى إدخال بريد إلكتروني صحيح.'
      );
      return;
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div>
      <SubpageHeader
        title={lang === 'en' ? 'Contact Us' : 'تواصل معنا'}
        subtitle={SCHOOL_INFO.address[lang]}
        imageSrc="./images/drive/drive_1zAWAMp0K-ih.jpg"
        imageAlt={SCHOOL_INFO.name[lang]}
      />

      {/* Contact Form matching stemegypt.net/contact.html .form-style-5 */}
      <section className="py-12 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="max-w-[520px] mx-auto bg-[#f4f7f8] p-6 sm:p-8 rounded-lg shadow-xs">
            <form onSubmit={handleSubmit} noValidate>
              <fieldset className="mb-4">
                <legend className="font-oswald text-xl font-semibold text-[#1c1a3c] mb-4 flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-[30px] h-[30px] bg-[#1c1a3c] text-white text-sm rounded-[15px_15px_15px_0]">
                    1
                  </span>
                  <span>{lang === 'en' ? 'User Info' : 'بيانات المرسل'}</span>
                </legend>

                <input
                  type="text"
                  name="Name"
                  placeholder={lang === 'en' ? 'Name' : 'الاسم بالكامل'}
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#e8eeef] text-[#343a40] placeholder-[#6c757d] p-3 rounded mb-5 focus:outline-2 focus:outline-[#1c1a3c]"
                  required
                />

                <input
                  type="email"
                  name="E-Mail"
                  placeholder={lang === 'en' ? 'E-Mail' : 'البريد الإلكتروني'}
                  maxLength={60}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#e8eeef] text-[#343a40] placeholder-[#6c757d] p-3 rounded mb-5 focus:outline-2 focus:outline-[#1c1a3c]"
                  required
                />

                <input
                  type="tel"
                  name="Phone-Number"
                  placeholder={lang === 'en' ? 'Phone Number' : 'رقم الهاتف'}
                  maxLength={25}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-[#e8eeef] text-[#343a40] placeholder-[#6c757d] p-3 rounded mb-6 focus:outline-2 focus:outline-[#1c1a3c]"
                  required
                />

                <legend className="font-oswald text-xl font-semibold text-[#1c1a3c] mb-4 flex items-center gap-2">
                  <span className="inline-flex items-center justify-center w-[30px] h-[30px] bg-[#1c1a3c] text-white text-sm rounded-[15px_15px_15px_0]">
                    2
                  </span>
                  <span>{lang === 'en' ? 'Message' : 'الرسالة'}</span>
                </legend>

                <textarea
                  name="Message"
                  rows={4}
                  placeholder={
                    lang === 'en' ? 'Recommendations or Questions' : 'استفسارك أو مقترحك'
                  }
                  maxLength={400}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-[#e8eeef] text-[#343a40] placeholder-[#6c757d] p-3 rounded mb-4 focus:outline-2 focus:outline-[#1c1a3c]"
                  required
                />

                {error && (
                  <div className="p-3 mb-4 rounded bg-red-100 text-red-800 text-sm text-center font-medium">
                    {error}
                  </div>
                )}

                {submitted && (
                  <div className="p-3 mb-4 rounded bg-[#2f7d32] text-white text-sm text-center font-medium flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {lang === 'en'
                        ? 'Your inquiry has been recorded. For official notices, please message the school Facebook page or visit the campus office.'
                        : 'تم تسجيل رسالتك بنجاح. للاستفسارات الرسمية يرجى مراسلة الصفحة الرسمية على فيسبوك أو مراجعة إدارة المدرسة.'}
                    </span>
                  </div>
                )}
              </fieldset>

              <button
                type="submit"
                className="w-full bg-[#1c1a3c] hover:bg-[#0b0b15] text-white font-oswald text-2xl py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Send' : 'إرسال'}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Follow Us / Verified Official Channels matching stemegypt.net/contact.html */}
      <section className="py-10 bg-white">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="section-head">
            <h2>{lang === 'en' ? 'Official Channels & Location' : 'قنوات التواصل والعنوان الرسمي'}</h2>
          </div>

          <div className="mt-8 mb-6 p-6 bg-[#f4f7f8] border border-slate-200 rounded-lg flex flex-col sm:flex-row items-center gap-6 text-center sm:text-start">
            <img
              src={PRINCIPAL_COUNSELING_PROFILE.photo}
              alt={PRINCIPAL_COUNSELING_PROFILE.name[lang]}
              className="w-24 aspect-[17/20] rounded-lg object-cover object-top border border-slate-300 shadow-xs shrink-0"
            />
            <div className="flex-1">
              <div className="text-xs font-bold uppercase tracking-wider text-[#ce1c3c] mb-1">
                {PRINCIPAL_COUNSELING_PROFILE.title[lang]}
              </div>
              <h3 className="text-lg font-bold text-[#1c1a3c]">
                {PRINCIPAL_COUNSELING_PROFILE.name[lang]}
              </h3>
              <p className="text-sm text-[#495057] mt-1 mb-2">
                {PRINCIPAL_COUNSELING_PROFILE.roleSummary[lang]}
              </p>
              <a
                href={`mailto:${PRINCIPAL_COUNSELING_PROFILE.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#226aa1] hover:underline"
                dir="ltr"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{PRINCIPAL_COUNSELING_PROFILE.email}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <a
              href={SCHOOL_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-[#f4f7f8] rounded-lg hover:bg-slate-100 transition-colors flex flex-col items-center gap-3"
            >
              <Facebook className="w-12 h-12 text-[#3b5998]" />
              <span className="font-bold text-[#1c1a3c]">
                {lang === 'en' ? 'Official Facebook Page' : 'الصفحة الرسمية على فيسبوك'}
              </span>
              <span className="text-xs text-[#6c757d]">
                facebook.com/thanawybnat
              </span>
            </a>

            <a
              href={SCHOOL_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-[#f4f7f8] rounded-lg hover:bg-slate-100 transition-colors flex flex-col items-center gap-3"
            >
              <MapPin className="w-12 h-12 text-[#ce1c3c]" />
              <span className="font-bold text-[#1c1a3c]">
                {lang === 'en' ? 'Campus Address' : 'عنوان المدرسة'}
              </span>
              <span className="text-xs text-[#495057]">{SCHOOL_INFO.address[lang]}</span>
            </a>

            <a
              href={SCHOOL_INFO.moeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 bg-[#f4f7f8] rounded-lg hover:bg-slate-100 transition-colors flex flex-col items-center gap-3"
            >
              <Landmark className="w-12 h-12 text-[#1c1a3c]" />
              <span className="font-bold text-[#1c1a3c]">
                {lang === 'en' ? 'Educational Authority' : 'الإدارة والوزارة'}
              </span>
              <span className="text-xs text-[#6c757d]">{SCHOOL_INFO.administration[lang]}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
