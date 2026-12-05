export type Lang = 'en' | 'ar';

export interface BilingualText {
  en: string;
  ar: string;
}

export const SCHOOL_INFO = {
  name: {
    en: 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls',
    ar: 'مدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات',
  },
  formerName: {
    en: 'Formerly known as Mansoura New Secondary School for Girls',
    ar: 'المعروفة سابقاً بمدرسة المنصورة الثانوية الجديدة بنات',
  },
  shortBrandTitle: {
    en: 'Mansoura secondary school for girls',
    ar: 'Mansoura secondary school for girls',
  },
  shortBrandSubtitle: {
    en: 'الشهيد المقدم احمد حسن غنيم الثانوية بنات',
    ar: 'الشهيد المقدم احمد حسن غنيم الثانوية بنات',
  },
  address: {
    en: '28 Al-Hendawi St., off Gehan St. Extension (opposite Mansoura University Stadium), First Mansoura, Dakahlia, Egypt',
    ar: '٢٨ شارع الهنداوي، امتداد شارع جيهان (أمام استاد جامعة المنصورة)، حي أول المنصورة، الدقهلية',
  },
  shortAddress: {
    en: '28 Al-Hendawi St., Gehan Ext., Mansoura, Dakahlia',
    ar: '٢٨ شارع الهنداوي، امتداد جيهان، المنصورة، الدقهلية',
  },
  administration: {
    en: 'West Mansoura Educational Administration · Dakahlia Directorate of Education',
    ar: 'إدارة غرب المنصورة التعليمية · مديرية التربية والتعليم بالدقهلية',
  },
  ministry: {
    en: 'Ministry of Education and Technical Education',
    ar: 'وزارة التربية والتعليم والتعليم الفني',
  },
  facebookUrl: 'https://www.facebook.com/thanawybnat/?locale=ar_AR',
  moeUrl: 'https://moe.gov.eg/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=28+Al+Hendawi+St+Gehan+Extension+Mansoura+Dakahlia+Egypt',
};

export interface AdminTeamMember {
  id: string;
  name: BilingualText;
  role: BilingualText;
  department: BilingualText;
  initials: string;
  photo?: string;
  email?: string;
}

export const PRINCIPAL_COUNSELING_PROFILE = {
  name: {
    en: 'Mrs. Hasna Husen',
    ar: 'الأستاذة حسناء حسين',
  },
  alternateSpelling: 'Hasnaa Hussein',
  title: {
    en: 'School Principal & Head of Student Counseling',
    ar: 'مديرة المدرسة ومسؤولة الإرشاد الأكاديمي والطلابي',
  },
  roleSummary: {
    en: 'Serving as School Principal and Head of Student Counseling at Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls under the West Mansoura Educational Administration. Oversees Grades 10–12 General Secondary academic advising, university placement counseling, student records verification, and institutional administration.',
    ar: 'مديرة المدرسة ومسؤولة الإرشاد الأكاديمي والطلابي بمدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات التابعة لإدارة غرب المنصورة التعليمية. تشرف على التوجيه الأكاديمي لطالبات الصفوف الأول والثاني والثالث الثانوي، وإرشاد المسارات الجامعية، والاعتماد المؤسسي الرسمي.',
  },
  email: 'hasnahusen@mansourasecgirls.school',
  photo: './assets/aistudio/hasna_husen_portrait.jpg',
  officeHours: {
    en: 'Sunday – Thursday · 8:00 AM – 2:00 PM (EET)',
    ar: 'الأحد – الخميس · ٨:٠٠ صباحاً – ٢:٠٠ ظهراً',
  },
};

// Administration & Counseling Team directory — add photo/email or additional staff entries here
export const ADMIN_LEADERSHIP_TEAM: AdminTeamMember[] = [
  {
    id: 'vp-hweidy',
    name: { en: 'Mrs. Hweidy Halim', ar: 'الأستاذة هويدي حليم' },
    role: { en: 'Vice Principal', ar: 'وكيلة المدرسة' },
    department: { en: 'School Administration & Academic Affairs', ar: 'الإدارة المدرسية والشئون التعليمية' },
    initials: 'HH',
    photo: '',
    email: '',
  },
  {
    id: 'vp-iman',
    name: { en: 'Mrs. Iman Mostafa', ar: 'الأستاذة إيمان مصطفى' },
    role: { en: 'Vice Principal · Student Affairs', ar: 'وكيلة المدرسة · شئون الطالبات' },
    department: { en: 'Student Affairs & Enrollment Records', ar: 'شئون الطالبات وسجلات القيد' },
    initials: 'IM',
    photo: '',
    email: '',
  },
  {
    id: 'vp-gilan',
    name: { en: 'Mrs. Gilan El-Selkawy', ar: 'الأستاذة جيلان السلكاوي' },
    role: { en: 'Vice Principal', ar: 'وكيلة المدرسة' },
    department: { en: 'School Administration & Activities', ar: 'الإدارة المدرسية والأنشطة' },
    initials: 'GS',
    photo: '',
    email: '',
  },
  {
    id: 'counselor-nafisa',
    name: { en: 'Mrs. Nafisa El-Morsy Abu El-Abbas', ar: 'الأستاذة نفيسة المرسي أبو العباس' },
    role: { en: 'Senior Psychological & Student Counselor', ar: 'أخصائي كبير تربية نفسية وإرشاد طلابي' },
    department: { en: 'Psychological Counseling & Student Support', ar: 'التربية النفسية والدعم الطلابي' },
    initials: 'NM',
    photo: '',
    email: '',
  },
  {
    id: 'social-hala',
    name: { en: 'Mrs. Hala Hafez', ar: 'الأستاذة هالة حافظ' },
    role: { en: 'Student Activities & Social Education Specialist', ar: 'أخصائي التربية الاجتماعية والاتحادات الطلابية' },
    department: { en: 'Social Education & Student Counseling', ar: 'التربية الاجتماعية والأنشطة الطلابية' },
    initials: 'HF',
    photo: '',
    email: '',
  },
  {
    id: 'social-abeer',
    name: { en: 'Mrs. Abeer Abu Arab', ar: 'الأستاذة عبير أبو عرب' },
    role: { en: 'Student Activities & Social Education Specialist', ar: 'أخصائي التربية الاجتماعية والاتحادات الطلابية' },
    department: { en: 'Social Education & Student Leadership', ar: 'التربية الاجتماعية والقيادة الطلابية' },
    initials: 'AA',
    photo: '',
    email: '',
  },
];

export interface HeroSlideItem {
  id: string;
  image: string;
  imgPosition?: string;
  typewriter: BilingualText;
  subtitle: BilingualText;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'slide-1',
    image: './assets/aistudio/1715266399_47b66bb6.jpeg',
    imgPosition: 'object-[center_82%]',
    typewriter: {
      en: 'Mansoura secondary school for girls',
      ar: 'الشهيد المقدم أحمد حسن غنيم الثانوية بنات',
    },
    subtitle: {
      en: 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls | West Mansoura Educational Administration',
      ar: 'مدرسة المنصورة الثانوية الجديدة بنات سابقاً | إدارة غرب المنصورة التعليمية',
    },
  },
  {
    id: 'slide-2',
    image: './assets/aistudio/images_6b1d2331.jpg',
    imgPosition: 'object-center',
    typewriter: {
      en: 'Established 1986 · Official Campus Entrance',
      ar: 'تأسست عام ١٩٨٦ م · البوابة الرسمية للمدرسة',
    },
    subtitle: {
      en: 'Martyr Lt. Col. Ahmed Hassan Rashad Ghoneim · Formerly Mansoura New Secondary Girls',
      ar: 'مدرسة الشهيد المقدم أحمد حسن رشاد غنيم · المنصورة الثانوية الجديدة بنات سابقاً',
    },
  },
  {
    id: 'slide-4',
    image: './images/fb/cover.jpg',
    imgPosition: 'object-center',
    typewriter: {
      en: 'Main School Building & Courtyard',
      ar: 'المبنى الرئيسي والفناء المدرسي',
    },
    subtitle: {
      en: '28 Al-Hendawi St., Gehan Ext., Mansoura, Dakahlia',
      ar: '٢٨ شارع الهنداوي، امتداد جيهان، المنصورة، الدقهلية',
    },
  },
];

export const HOME_SECTIONS = {
  overview: {
    heading: {
      en: 'Mansoura secondary school for girls',
      ar: 'مدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات',
    },
    body: {
      en: 'Situated at 28 Al-Hendawi Street off Gehan Street Extension opposite Mansoura University Stadium under the West Mansoura Educational Administration, the school pairs Egyptian General Secondary education with Republic & International honors — including VANDA 2025 Gold Award (1st Republic, 11th World), YLF Students Union Leaders 1st Republic, Powerlifting Republic Gold, Governorate Intellectual Forum & Monodrama honors, and QUREO / TOFAS Programming & AI assessments.',
      ar: 'تقع المدرسة في ٢٨ شارع الهنداوي المتفرع من امتداد شارع جيهان أمام استاد جامعة المنصورة، وتتبع إدارة غرب المنصورة التعليمية بالدقهلية، وتجمع بين التعليم الثانوي العام والتفوق على مستوى الجمهورية والعالم؛ منها الميدالية الذهبية بأولمبياد فاندا للعلوم ٢٠٢٥ (الأول جمهوري والحادي عشر عالمياً)، والمركز الأول جمهوري بقادة مدارس الجمهورية، وذهبية القوة البدنية، ومركز أول محافظة بالملتقى الفكري.',
    },
    cta: {
      en: 'About the School',
      ar: 'عن المدرسة',
    },
  },
  academics: {
    title: {
      en: 'Academics',
      ar: 'النظام الأكاديمي',
    },
    body: {
      en: 'Delivering the Egyptian Ministry of Education General Secondary curriculum (Grades 10–12), Grade 10 QUREO / TOFAS Programming & AI assessments, creative English & science projects, and Industrial Arts workshops.',
      ar: 'تطبق المدرسة مناهج التعليم الثانوي العام المعتمدة من وزارة التربية والتعليم (الصفوف الأول والثاني والثالث الثانوي)، إلى جانب اختبارات البرمجة والذكاء الاصطناعي (TOFAS / QUREO) ومشروعات اللغات والعلوم والمجال الصناعي.',
    },
    cta: {
      en: 'Explore Academics',
      ar: 'تفاصيل الدراسة',
    },
  },
  admissions: {
    heading: {
      en: 'ADMISSIONS & ENROLLMENT',
      ar: 'القبول والتنسيق بالمدرسة',
    },
    body: {
      en: 'Admission follows the annual Preparatory Certificate (Shahaada El-Eidadeya) threshold established by Dakahlia Governorate for public secondary schools within the West Mansoura Educational Administration.',
      ar: 'يتم القبول بالمدرسة سنوياً وفق تنسيق الشهادة الإعدادية المعتمد من محافظة الدقهلية ومديرية التربية والتعليم ضمن النطاق الجغرافي لإدارة غرب المنصورة التعليمية.',
    },
    cta: {
      en: 'Admission Eligibility Criteria',
      ar: 'شروط القبول والتقديم',
    },
  },
  alumni: {
    title: {
      en: 'Graduates & University Tracks',
      ar: 'الخريجات والمسارات الجامعية',
    },
    body: {
      en: 'Preparing young women across Grades 10–12 for admission to Egyptian universities across Medicine, Engineering, Computers & AI, Economics, Al-Alsun, and Humanities.',
      ar: 'إعداد طالبات المرحلة الثانوية بالصفوف الثلاثة للالتحاق بالكليات الجامعية المصرية في التخصصات الطبية والهندسية والحاسبات والذكاء الاصطناعي والألسن والعلوم الإنسانية.',
    },
    cta: {
      en: 'View University Tracks',
      ar: 'استعراض المسارات الجامعية',
    },
  },
};

export interface CampusMomentItem {
  id: string;
  src: string;
  title: BilingualText;
  caption: BilingualText;
}

export const CAMPUS_MOMENTS: CampusMomentItem[] = [
  {
    id: 'campus-main',
    src: './assets/aistudio/1715266399_47b66bb6.jpeg',
    title: {
      en: 'School Courtyard, Flags & Main Buildings',
      ar: 'فناء المدرسة ومبانيها والأعلام المصرية',
    },
    caption: {
      en: 'Multi-story academic wings, basketball courtyard, and the School Vision & Mission monument.',
      ar: 'المباني التعليمية وفناء الأنشطة الرياضية ولوحة الرؤية والرسالة.',
    },
  },
  {
    id: 'campus-gate',
    src: './assets/aistudio/images_6b1d2331.jpg',
    title: {
      en: 'Official Main Entrance Signage (Founded 1986)',
      ar: 'البوابة الرئيسية ولافتة التأسيس (١٩٨٦ م)',
    },
    caption: {
      en: 'Honoring Martyr Lt. Col. Ahmed Hassan Rashad Ghoneim · Established 1406 AH / 1986 AD.',
      ar: 'مدرسة الشهيد المقدم أحمد حسن رشاد غنيم — المنصورة الثانوية الجديدة بنات سابقاً — تأسست عام ١٩٨٦ م.',
    },
  },
  {
    id: 'campus-facade',
    src: './images/fb/cover.jpg',
    title: {
      en: 'Courtyard Open-Book Vision Monument',
      ar: 'نُصب الرؤية والرسالة في الفناء المدرسي',
    },
    caption: {
      en: 'Landscaped entrance courtyard overlooking the central assembly square.',
      ar: 'الواجهة الرئيسية والفناء المزود بالمسطحات الخضراء.',
    },
  },
  {
    id: 'campus-assembly-honors',
    src: './images/drive/drive_1D4K7NXRUQnW.jpg',
    title: {
      en: 'Morning Assembly & Honor Roll Banners',
      ar: 'طابور الصباح ولافتات لوحة الشرف',
    },
    caption: {
      en: 'Principal Mrs. Hasnaa Hussein with honored students beside the Martyr mural.',
      ar: 'مديرة المدرسة الأستاذة حسناء حسين تكرم الطالبات المتفوقات في طابور الصباح.',
    },
  },
  {
    id: 'campus-100m-trees',
    src: './images/drive/drive_17EjSnporOt_.jpg',
    title: {
      en: 'Student Union & "100 Million Trees" Environmental Initiative',
      ar: 'الاتحادات الطلابية ومشروع ١٠٠ مليون شجرة',
    },
    caption: {
      en: 'Students and faculty recognized for Student Union civic and environmental engagement.',
      ar: 'تكريم طالبات الاتحادات الطلابية ضمن مبادرة رئيس الجمهورية مشروع ١٠٠ مليون شجرة.',
    },
  },
  {
    id: 'campus-tourism-trip',
    src: './images/drive/drive_195fKQe7mxoj.jpg',
    title: {
      en: 'Mansoura University Faculty of Tourism Museum Visit',
      ar: 'زيارة متحف كلية السياحة والفنادق بجامعة المنصورة',
    },
    caption: {
      en: 'Student educational field trip exploring archaeological heritage with university faculty.',
      ar: 'جولة ميدانية لطالبات المدرسة داخل المتحف الأثري بكلية السياحة والفنادق.',
    },
  },
  {
    id: 'campus-delegation',
    src: './images/drive/drive_1RPnjnOtG-Yx.jpg',
    title: {
      en: 'Student Reception Delegation',
      ar: 'وفد طالبات الاستقبال والأنشطة',
    },
    caption: {
      en: 'Student leaders welcoming visiting educational officials with school sashes.',
      ar: 'طالبات المدرسة بأوشحة الترحيب خلال استقبال القيادات التعليمية.',
    },
  },
  {
    id: 'campus-dawy',
    src: './images/drive/drive_15kWg4n02zXV.jpg',
    title: {
      en: 'Dawy National Initiative ("Baladna... Amana")',
      ar: 'المبادرة الوطنية دوي ("بلدنا أمانة")',
    },
    caption: {
      en: 'Student empowerment showcase hosted with school leadership.',
      ar: 'مشاركة طالبات المدرسة في فعاليات "رحلة الإنجاز" والمبادرة الوطنية دوي.',
    },
  },
  {
    id: 'campus-scientific-seminar',
    src: './images/drive/drive_1HYvAKbG7qB6.jpg',
    title: {
      en: 'Scientific Research Team & Integrated Sciences Seminar',
      ar: 'فريق البحث العلمي وندوة العلوم المتكاملة والبيئة',
    },
    caption: {
      en: 'Principal Mrs. Hasnaa Hussein and teacher Mrs. Zainab Mansour with the Scientific Research Team exploring modern technology and environmental sustainability.',
      ar: 'طالبات فريق البحث العلمي مع مديرة المدرسة أ/ حسناء حسين ومعلمة العلوم المتكاملة أ/ زينب منصور في ندوة تأثير التكنولوجيا على البيئة.',
    },
  },
  {
    id: 'campus-science-club-visit',
    src: './images/drive/drive_1vchPGAiRA79.jpg',
    title: {
      en: 'West Mansoura Secondary Education Visit & Science Club',
      ar: 'زيارة مدير التعليم الثانوي بغرب المنصورة ونادي العلوم',
    },
    caption: {
      en: 'Mrs. Amal Tork and Principal Mrs. Hasnaa Hussein reviewing Science Club models, Home Economics, and inter-class basketball.',
      ar: 'الأستاذة أمل ترك ومديرة المدرسة أ/ حسناء حسين خلال متابعة نماذج نادي العلوم والاقتصاد المنزلي ودوري السلة.',
    },
  },
  {
    id: 'campus-renewable-energy-library',
    src: './images/drive/drive_1X_Ivlwo0L0R.jpg',
    title: {
      en: 'Renewable Energy Symposium at the School Library',
      ar: 'ندوة ترشيد الكهرباء والطاقة المتجددة بمكتبة المدرسة',
    },
    caption: {
      en: 'North Delta Electricity lecturers and school leaders honoring students during the renewable energy awareness symposium.',
      ar: 'محاضرو شركة شمال الدلتا لتوزيع الكهرباء وإدارة المدرسة يكرّمون الطالبات المشاركات في ندوة الطاقة المتجددة بالمكتبة.',
    },
  },
  {
    id: 'campus-autism-awareness',
    src: './images/drive/drive_15aPKNIhmX3J.jpg',
    title: {
      en: 'World Autism Awareness Day Student Brochure',
      ar: 'مطوية اليوم العالمي للتوحد — وحدة تكافؤ الفرص',
    },
    caption: {
      en: 'Students with Principal Mrs. Hasnaa Hussein and coordinator Mrs. Dalia El-Sherif presenting the April 2 awareness brochure.',
      ar: 'طالبات المدرسة مع أ/ حسناء حسين وأ/ داليا الشريف خلال عرض مطوية التوعية باليوم العالمي للتوحد.',
    },
  },
];

export type CompetitionLevelKey =
  | 'national'
  | 'governorate'
  | 'administration'
  | 'school';

export type ClassificationKey =
  | 'victory'
  | 'assessment-notice'
  | 'school-activity';

export interface AchievementAwardItem {
  id: string;
  orderDate: string;
  dateLabel: BilingualText;
  studentOrTeam: BilingualText;
  competitionName: BilingualText;
  technologyField: BilingualText;
  awardPosition: BilingualText;
  classification: ClassificationKey;
  levelKey: CompetitionLevelKey;
  competitionLevel: BilingualText;
  organizingInstitution: BilingualText;
  evidenceDescription: BilingualText;
  photos: string[];
}

export const ACHIEVEMENTS_AND_AWARDS: AchievementAwardItem[] = [
  {
    id: 'fb-post-1-industrial-broadcast',
    orderDate: '2026-12-03T10:40:27',
    dateLabel: {
      en: 'December 3, 2026',
      ar: '٣ ديسمبر ٢٠٢٦',
    },
    studentOrTeam: {
      en: 'Educational Media Team (Head: Mrs. Naglaa El-Desouky) & Industrial Arts (Senior Teacher: Mrs. Nagwa Saber)',
      ar: 'أسرة الإعلام التربوي (رئيس القسم أ/ نجلاء الدسوقي) وجماعة المجال الصناعي (معلم كبير أ/ نجوى صابر)',
    },
    competitionName: {
      en: 'Morning Educational Broadcast & Fretwork Woodcraft Display ("Fan Al-Arket")',
      ar: 'إذاعة برنامج المجال الصناعي وعرض مشغولات فن الأركت الخشبية',
    },
    technologyField: {
      en: 'Applied Industrial Crafts & Educational Media',
      ar: 'المجال الصناعي وفن الأركت والإعلام التربوي',
    },
    awardPosition: {
      en: 'Morning Assembly Showcase',
      ar: 'عرض نشاط مدرسي صباحي',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'Martyr Ahmed Hassan Ghoneim Secondary School for Girls (Principal: Mrs. Hasnaa Hussein; Vice Principals: Hweidy Halim, Iman Mostafa, Gilan El-Selkawy)',
      ar: 'مدرسة الشهيد أحمد حسن غنيم الثانوية بنات (مديرة المدرسة أ/ حسناء حسين والوكيلات هويدي حليم، إيمان مصطفى، جيلان السلكاوي)',
    },
    evidenceDescription: {
      en: 'Courtyard morning program featuring Quran recitation, Hadith, wisdom, a talk on fretwork art ("Fan Al-Arket"), and student-crafted wooden lampshades attended by school leadership.',
      ar: 'برنامج إذاعي صباحي متكامل بمشاركة طالبات الإعلام التربوي والمجال الصناعي لعرض نماذج ومشغولات فن الأركت الخشبية بحضور قيادة المدرسة.',
    },
    photos: [
      './images/fb/post_1_album_4.jpg',
      './images/fb/post_1_album_1.jpg',
      './images/fb/post_1_album_2.jpg',
      './images/fb/post_1_album_3.jpg',
    ],
  },
  {
    id: 'drive-equal-opportunities-seminar-2026',
    orderDate: '2026-11-23T11:00:00',
    dateLabel: {
      en: 'November 23, 2026',
      ar: '٢٣ نوفمبر ٢٠٢٦',
    },
    studentOrTeam: {
      en: 'Participating Students & School Equal Opportunities Coordinator',
      ar: 'طالبات المدرسة ومنسق قسم تكافؤ الفرص بالمدرسة',
    },
    competitionName: {
      en: 'Presidential Initiative Seminar: "Together with Awareness We Protect Her"',
      ar: 'ندوة المبادرة الرئاسية "معاً بالوعي نحميها" — قسم تكافؤ الفرص وحقوق الإنسان',
    },
    technologyField: {
      en: 'Digital Awareness, Media Literacy & Cyber-Bullying Prevention',
      ar: 'الوعي الرقمي ومواجهة الشائعات والتصدي للتنمر الإلكتروني',
    },
    awardPosition: {
      en: 'Educational Administration Seminar',
      ar: 'ندوة توعوية على مستوى الإدارة التعليمية',
    },
    classification: 'school-activity',
    levelKey: 'administration',
    competitionLevel: {
      en: 'West Mansoura Educational Administration',
      ar: 'إدارة غرب المنصورة التعليمية',
    },
    organizingInstitution: {
      en: 'West Mansoura Equal Opportunities & Human Rights Division (Ms. Amal Refaat Ismail & Ms. Ghada Salama Gomaa) under Dr. Amany Mahmoud, Dr. Khaled Khalaf Qobeisy & Principal Mrs. Hasnaa Hussein',
      ar: 'قسم تكافؤ الفرص وحقوق الإنسان بإدارة غرب المنصورة (أ/ أمل رفعت إسماعيل وأ/ غادة سلامة جمعة) وتوجيهات الدكتورة أماني محمود والدكتور خالد خلف قبيصي ومديرة المدرسة أ/ حسناء حسين',
    },
    evidenceDescription: {
      en: 'Interactive seminar in the school auditorium addressing digital citizenship, countering rumors, and preventing verbal, physical, and electronic bullying.',
      ar: 'ندوة توعوية في قاعة المدرسة ضمن مبادرة المجلس القومي للمرأة حول الوعي الرقمي ومواجهة الشائعات والتصدي للتنمر.',
    },
    photos: ['./images/drive/drive_1zAWAMp0K-ih.jpg', './images/drive/drive_1YFf1cUSeCKj.jpg'],
  },
  {
    id: 'drive-attendance-honors-1119',
    orderDate: '2026-11-19T09:00:00',
    dateLabel: {
      en: 'November 19',
      ar: '١٩ نوفمبر',
    },
    studentOrTeam: {
      en: 'Zero-Absence Exemplary Students & Closing Exhibition Participants',
      ar: 'الطالبات المنتظمات في الحضور دون غياب والمشاركات بالمعرض الختامي للأنشطة',
    },
    competitionName: {
      en: 'Morning Assembly Ceremony: Regular Attendance & Closing Activities Exhibition Honors',
      ar: 'تكريم الطالبات المنتظمات في الحضور وشهادات المعرض الختامي للأنشطة',
    },
    technologyField: {
      en: 'Student Conduct, Attendance Excellence & Co-Curricular Exhibition',
      ar: 'الانضباط المدرسي والمشاركة بالمعرض الختامي للأنشطة',
    },
    awardPosition: {
      en: 'Appreciation Certificates & Morning Assembly Honors',
      ar: 'شهادات شكر وتقدير في طابور الصباح',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'Student Affairs Office (Mrs. Iman Mostafa) & Principal Mrs. Hasnaa Hussein',
      ar: 'أسرة شئون الطالبات (أ/ إيمان مصطفى) ومديرة المدرسة الأستاذة حسناء حسين',
    },
    evidenceDescription: {
      en: 'Principal Mrs. Hasnaa Hussein presenting certificates in the courtyard to exemplary zero-absence students alongside honor banners celebrating 1st-Republic Quran achiever Baraa Taha Abdel Hamid.',
      ar: 'مديرة المدرسة الأستاذة حسناء حسين تسلم الطالبات شهادات التقدير في طابور الصباح أمام لافتات التميز ولوحة شرف الأولى على الجمهورية براءة طه عبد الحميد.',
    },
    photos: ['./images/drive/drive_1D4K7NXRUQnW.jpg', './images/drive/drive_14vBfVk_XDpb.jpg'],
  },
  {
    id: 'drive-tourism-visit-1116',
    orderDate: '2026-11-16T10:00:00',
    dateLabel: {
      en: 'November 16',
      ar: '١٦ نوفمبر',
    },
    studentOrTeam: {
      en: '20 School Students & Practical-Training Student Teachers',
      ar: '٢٠ طالبة من المدرسة وطالبات التربية العملي',
    },
    competitionName: {
      en: 'Educational Field Visit to Faculty of Tourism & Hotels Museum (Mansoura University)',
      ar: 'زيارة ميدانية تعليمية لمتحف كلية السياحة والفنادق — جامعة المنصورة',
    },
    technologyField: {
      en: 'Heritage, Tourism Guidance & Academic Collaboration',
      ar: 'التراث والإرشاد السياحي والتعاون الجامعي',
    },
    awardPosition: {
      en: 'Educational University Visit',
      ar: 'زيارة علمية وثقافية',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School / University Collaboration',
      ar: 'تعاون مدرسي جامعي',
    },
    organizingInstitution: {
      en: 'Social Education Office (Mrs. Hala Hafez & Mrs. Abeer Abu Arab) under Principal Mrs. Hasnaa Hussein; hosted by Vice Dean Dr. Mohamed El-Zohry, Dr. Rania El-Sayed Ahmed & Dr. Ahmed Abdel Wareth',
      ar: 'مكتب التربية الاجتماعية (أ/ هالة حافظ وأ/ عبير أبو عرب) برعاية أ/ حسناء حسين، واستقبال وكيل الكلية د/ محمد عبد الفتاح الزهري ود/ رانيا السيد أحمد ود/ أحمد عبد الوارث',
    },
    evidenceDescription: {
      en: 'Guided museum tour at Mansoura University Faculty of Tourism & Hotels featuring archaeological explanations by Dr. Ahmed Abdel Wareth.',
      ar: 'جولة تعليمية بالمتحف الأثري بكلية السياحة والفنادق وشرح ميداني من الدكتور أحمد عبد الوارث بقسم الإرشاد السياحي.',
    },
    photos: ['./images/drive/drive_195fKQe7mxoj.jpg', './images/drive/drive_1Yq9I0JGDuZw.jpg'],
  },
  {
    id: 'drive-vanda-science-2025',
    orderDate: '2025-07-01T00:00:00',
    dateLabel: {
      en: '2025',
      ar: '٢٠٢٥',
    },
    studentOrTeam: {
      en: 'Wafaa Amr Mohamed Mohamed Gabr Elmaghraby (Grade 10)',
      ar: 'الطالبة وفاء عمرو محمد محمد جبر المغربي (الصف الأول الثانوي)',
    },
    competitionName: {
      en: 'VANDA National Junior Science Olympiad 2025 (Science & Mathematics)',
      ar: 'مسابقة أولمبياد فاندا للعلوم والرياضيات ٢٠٢٥',
    },
    technologyField: {
      en: 'Science & Mathematics Olympiad',
      ar: 'العلوم والرياضيات والأولمبياد العلمي',
    },
    awardPosition: {
      en: 'Gold Award — 1st Place Republic (Egypt) & 11th Place Worldwide',
      ar: 'الميدالية الذهبية — المركز الأول جمهوري والمركز الحادي عشر على مستوى العالم',
    },
    classification: 'victory',
    levelKey: 'national',
    competitionLevel: {
      en: 'National & International Level',
      ar: 'مستوى الجمهورية والمستوى العالمي',
    },
    organizingInstitution: {
      en: 'SIMCC Scientific Committee (VANDA NJSO 2025 · Cert A0493500) & School Leadership (Principal Mrs. Hasnaa Hussein, Media Specialist Mrs. Naglaa El-Desouky)',
      ar: 'اللجنة العلمية الدولية (أولمبياد فاندا ٢٠٢٥) وتكريم إدارة المدرسة بقيادة أ/ حسناء حسين وأخصائية الإعلام أ/ نجلاء الدسوقي',
    },
    evidenceDescription: {
      en: 'Official SIMCC Gold Award Certificate presented to Grade 10 student Wafaa Amr Mohamed Mohamed Gabr Elmaghraby (Cert A0493500) alongside her Principal’s office floral recognition ceremony.',
      ar: 'شهادة الميدالية الذهبية المعتمدة للطالبة وفاء عمرو المغربي وصورة تكريمها بالورود في مكتب مديرة المدرسة.',
    },
    photos: ['./images/drive/drive_1QQlSUQCUVv_.jpg', './images/drive/drive_1MmG9pkF-3AN.jpg'],
  },
  {
    id: 'drive-powerlifting-2025',
    orderDate: '2025-06-22T00:00:00',
    dateLabel: {
      en: 'June 21–22, 2025',
      ar: '٢١ – ٢٢ يونيو ٢٠٢٥',
    },
    studentOrTeam: {
      en: 'Yasmine Ashraf (Under-23, 84.5 kg Class, Total 115 kg)',
      ar: 'الطالبة ياسمين أشرف (تحت ٢٣ سنة · وزن ٨٤٫٥ كجم · مجموع ١١٥ كجم)',
    },
    competitionName: {
      en: 'Egyptian Republic Powerlifting Championship — Deadlift',
      ar: 'بطولة الجمهورية للقوة البدنية — رفعة الديدليفت',
    },
    technologyField: {
      en: 'National Athletics & Strength Sports',
      ar: 'البطولات الرياضية والقوة البدنية',
    },
    awardPosition: {
      en: '1st Place Republic & Gold Medal',
      ar: 'المركز الأول على مستوى الجمهورية والميدالية الذهبية',
    },
    classification: 'victory',
    levelKey: 'national',
    competitionLevel: {
      en: 'National / Republic Level',
      ar: 'مستوى الجمهورية',
    },
    organizingInstitution: {
      en: 'Egyptian Powerlifting Federation (Matariya Youth Center, Dakahlia Zone; Pres. Maj. Gen. Mahmoud Barakat)',
      ar: 'الاتحاد المصري للقوة البدنية (مركز شباب المطرية — منطقة الدقهلية — برئاسة اللواء محمود بركات)',
    },
    evidenceDescription: {
      en: 'Champion Yasmine Ashraf wearing the Gold Medal with her stamped Egyptian Powerlifting Federation certificate confirming 1st Place on Republic level.',
      ar: 'تتويج البطلة ياسمين أشرف بالميدالية الذهبية وشهادة الاتحاد المصري للقوة المعتمدة بالمركز الأول على مستوى الجمهورية.',
    },
    photos: ['./images/drive/drive_1Oi1MM7nUeOs.jpg', './images/drive/drive_1De37GKXygrD.jpg'],
  },
  {
    id: 'drive-scientific-research-seminar-2025',
    orderDate: '2025-04-15T11:16:00',
    dateLabel: {
      en: 'April 15, 2025',
      ar: '١٥ أبريل ٢٠٢٥',
    },
    studentOrTeam: {
      en: 'School Scientific Research Team (Initiated by Student Wafaa Amr El-Maghraby)',
      ar: 'طالبات فريق البحث العلمي بالمدرسة (فكرة الطالبة وفاء عمرو المغربي)',
    },
    competitionName: {
      en: 'Scientific Seminar: Impact of Modern Technology on the Surrounding Environment',
      ar: 'ندوة علمية: تأثير التكنولوجيا الحديثة على البيئة المحيطة',
    },
    technologyField: {
      en: 'Integrated Sciences, Soil Conservation & Air Quality',
      ar: 'العلوم المتكاملة والتربة الزراعية والهواء الجوي',
    },
    awardPosition: {
      en: 'Scientific Research Seminar & Integrated Sciences Models',
      ar: 'ندوة علمية متميزة وعروض مجسمات العلوم المتكاملة',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'Integrated Sciences Department — Supervised by Mrs. Zainab Mansour in open discussion with Principal Mrs. Hasnaa Hussein',
      ar: 'قسم العلوم المتكاملة — إشراف الأستاذة زينب منصور معلمة العلوم المتكاملة بحضور ومناقشة مديرة المدرسة',
    },
    evidenceDescription: {
      en: 'Prepared by the Scientific Research Team and initiated by student Wafaa Amr El-Maghraby under Integrated Sciences teacher Mrs. Zainab Mansour, featuring interactive student models and discussions with the Principal on leveraging modern technology to benefit agricultural soil and air quality.',
      ar: 'ندوة علمية أعدتها طالبات فريق البحث العلمي بفكرة الطالبة المتميزة وفاء عمرو المغربي وتحت إشراف الأستاذة زينب منصور معلمة العلوم المتكاملة، حيث دار النقاش بين فريق الندوة والطالبات ومديرة المدرسة حول إيجابيات وسلبيات التكنولوجيا الحديثة وتأثيرها على البيئة وكيفية الاستفادة منها لصالح التربة الزراعية والهواء الجوي.',
    },
    photos: [
      './images/drive/drive_1HYvAKbG7qB6.jpg',
      './images/drive/drive_1EVUuxsN8xcR.jpg',
      './images/drive/drive_1OrN9OPbdAva.jpg',
    ],
  },
  {
    id: 'drive-west-mansoura-inspection-2025',
    orderDate: '2025-04-13T11:10:00',
    dateLabel: {
      en: 'April 13, 2025',
      ar: '١٣ أبريل ٢٠٢٥',
    },
    studentOrTeam: {
      en: 'Science Club, Home Economics & Classes 1/2 & 1/6 Basketball Teams',
      ar: 'طالبات نادي العلوم والاقتصاد المنزلي وفريقا السلة (فصلا ١/٢ و ١/٦)',
    },
    competitionName: {
      en: 'West Mansoura Secondary Education Director Visit & Activity Showcase',
      ar: 'زيارة مديرة التعليم الثانوي بإدارة غرب المنصورة ومتابعة الأنشطة المدرسية',
    },
    technologyField: {
      en: 'Science Club Models, Home Economics & Inter-Class Athletics',
      ar: 'نادي العلوم والتكنولوجيا والاقتصاد المنزلي والنشاط الرياضي',
    },
    awardPosition: {
      en: 'Commended by West Mansoura Secondary Education Directorate',
      ar: 'إشادة وتقدير من مدير التعليم الثانوي بإدارة غرب التعليمية',
    },
    classification: 'school-activity',
    levelKey: 'administration',
    competitionLevel: {
      en: 'Educational Administration',
      ar: 'مستوى الإدارة التعليمية',
    },
    organizingInstitution: {
      en: 'Mrs. Amal Tork (Director of Secondary Education, West Mansoura Administration) accompanied by School Principal Mrs. Hasnaa Hussein',
      ar: 'الأستاذة أمل ترك (مدير التعليم الثانوي بإدارة غرب التعليمية) بمرافقة مديرة المدرسة الأستاذة حسناء حسين',
    },
    evidenceDescription: {
      en: 'Official educational follow-up by Mrs. Amal Tork commending students in Home Economics culinary practice, Science Club students presenting 3D technology-and-environment models (Carbon Cycle & habitat projects), and the Class 1/2 vs. 1/6 inter-class basketball league match.',
      ar: 'متابعة ميدانية للأستاذة أمل ترك لانتظام العملية التعليمية بالمدرسة، أشادت خلالها بطالبات الاقتصاد المنزلي، ومشاركات نادي العلوم في تصميم نماذج تربط بين التكنولوجيا الحديثة والبيئة المحيطة، ومباراة دوري الفصول لكرة السلة بين فصلي ١/٢ و ١/٦.',
    },
    photos: [
      './images/drive/drive_1vchPGAiRA79.jpg',
      './images/drive/drive_1nzRKnvDZWbA.jpg',
    ],
  },
  {
    id: 'drive-renewable-energy-symposium-2025',
    orderDate: '2025-04-08T00:00:00',
    dateLabel: {
      en: 'April 2025',
      ar: 'أبريل ٢٠٢٥',
    },
    studentOrTeam: {
      en: 'Participating Students & School Library Team (Mrs. Manal Assem & Mr. Abdel Fattah Hamdy)',
      ar: 'طالبات المدرسة وأسرة المكتبة (أ/ منال عاصم وأ/ عبد الفتاح حمدي)',
    },
    competitionName: {
      en: 'Electricity Rationalization & Renewable Energy Culture Symposium',
      ar: 'ندوة ترشيد استهلاك الطاقة الكهربائية ونشر ثقافة الطاقة الجديدة والمتجددة',
    },
    technologyField: {
      en: 'Clean Energy, Electrical Conservation & Sustainability',
      ar: 'ترشيد الكهرباء والطاقة الجديدة والمتجددة',
    },
    awardPosition: {
      en: 'Governorate & Directorate Energy Awareness Symposium',
      ar: 'ندوة توعوية وتكريم الطالبات على مستوى المديرية والإدارة',
    },
    classification: 'school-activity',
    levelKey: 'administration',
    competitionLevel: {
      en: 'Directorate & Administration Collaboration',
      ar: 'مبادرة مشتركة مع المديرية والإدارة',
    },
    organizingInstitution: {
      en: 'Lectured by Eng. Magdy El-Sayed Ismail & Dr. Iman Othman (North Delta Electricity Distribution Co.); coordinated by Mrs. Amal El-Husseiny, supervised by Mrs. Zainab Abdel Moneim & Mrs. Hoda El-Kerdawy under directives of Eng. Mohamed Fouad El-Rashidy, Dr. Essam Emara, Dr. Ahmed Yehia & Principal Mrs. Hasnaa Hussein',
      ar: 'محاضرة م/ مجدي السيد إسماعيل ود/ إيمان عثمان (شركة شمال الدلتا لتوزيع الكهرباء)، وتنفيذ أ/ أمل الحسيني منسق الطاقة بالمديرية، وإشراف أ/ زينب عبد المنعم وأ/ هدى الكرداوي برعاية وكيل أول الوزارة م/ محمد فؤاد الرشيدي ود/ عصام عمارة ود/ أحمد يحيى ومديرة المدرسة أ/ حسناء حسين',
    },
    evidenceDescription: {
      en: 'Hosted inside the school library in cooperation with North Delta Electricity Distribution Company to promote electricity rationalization and clean renewable energy awareness, concluding with certificates awarded to participating students.',
      ar: 'استضافت مكتبة المدرسة ندوة تثقيفية بالتعاون مع شركة شمال الدلتا لتوزيع الكهرباء لنشر ثقافة ترشيد استهلاك الكهرباء واستخدام الطاقة الجديدة والمتجددة مع توزيع شهادات تقدير للطالبات المشاركات.',
    },
    photos: [
      './images/drive/drive_1X_Ivlwo0L0R.jpg',
      './images/drive/drive_1N7YGgL1U0My.jpg',
    ],
  },
  {
    id: 'drive-theatrical-arts-governorate-2025',
    orderDate: '2025-04-05T00:00:00',
    dateLabel: {
      en: 'Governorate Finals',
      ar: 'نهائيات المديرية',
    },
    studentOrTeam: {
      en: 'School Theatrical Arts Ensemble Cast',
      ar: 'فريق التمثيل والمسرح المدرسي بالمدرسة',
    },
    competitionName: {
      en: 'Dakahlia Directorate Theatrical Arts Competition',
      ar: 'مسابقة الفنون المسرحية على مستوى مديرية الدقهلية',
    },
    technologyField: {
      en: 'Theatrical Arts & Ensemble Stage Performance',
      ar: 'الفنون المسرحية والأداء المسرحي الجماعي',
    },
    awardPosition: {
      en: '2nd Place Directorate Level (Governorate)',
      ar: 'المركز الثاني على مستوى المديرية (المحافظة)',
    },
    classification: 'victory',
    levelKey: 'governorate',
    competitionLevel: {
      en: 'Governorate / Directorate Level',
      ar: 'مستوى المديرية (المحافظة)',
    },
    organizingInstitution: {
      en: 'Dakahlia Directorate of Education — School Theater Supervision',
      ar: 'توجيه المسرح بمديرية التربية والتعليم بالدقهلية والنشاط المسرحي بالمدرسة',
    },
    evidenceDescription: {
      en: 'Ensemble cast of Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls winning 2nd Place across Dakahlia Directorate in the Theatrical Arts Competition before the official judging committee.',
      ar: 'فوز فريق التمثيل بمدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات بالمركز الثاني على مستوى مديرية التربية والتعليم بالدقهلية في مسابقة الفنون المسرحية.',
    },
    photos: [
      './images/drive/drive_11MYzv72B5M6.jpg',
      './images/drive/drive_1d2td9MK9Nxj.jpg',
      './images/drive/drive_1-spw0AV9TiO.jpg',
    ],
  },
  {
    id: 'drive-autism-awareness-brochure-2025',
    orderDate: '2025-04-02T00:00:00',
    dateLabel: {
      en: 'April 2, 2025 · World Autism Awareness Day',
      ar: '٢ أبريل ٢٠٢٥ · اليوم العالمي للتوحد',
    },
    studentOrTeam: {
      en: 'Equal Opportunities Student Creators & Coordinators',
      ar: 'مبدعات المدرسة ووحدة تكافؤ الفرص',
    },
    competitionName: {
      en: 'World Autism Awareness Day Educational Brochure',
      ar: 'إصدار مطوية توعوية بمناسبة اليوم العالمي للتوحد',
    },
    technologyField: {
      en: 'Inclusive Education, Digital Design & Equal Opportunities',
      ar: 'التربية الدامجة وتصميم المطبوعات وتكافؤ الفرص',
    },
    awardPosition: {
      en: 'Equal Opportunities Student Publication',
      ar: 'إصدار توعوي متميز لوحدة تكافؤ الفرص',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'Equal Opportunities Unit Coordinator Mrs. Dalia El-Sherif under Principal Mrs. Hasnaa Hussein',
      ar: 'منسق وحدة تكافؤ الفرص الأستاذة داليا الشريف ورعاية مديرة المدرسة الأستاذة حسناء حسين',
    },
    evidenceDescription: {
      en: 'Student editors digitally designed and printed an educational brochure explaining autism spectrum awareness, types, and symptoms to mark World Autism Awareness Day on April 2.',
      ar: 'بالتزامن مع اليوم العالمي للتوحد الموافق ٢ أبريل، أعدت مبدعات المدرسة بإشراف وحدة تكافؤ الفرص مطوية توعوية متكاملة للتعريف بالتوحد وأنواعه وأعراضه وتصميمها رقمياً بالمعمل.',
    },
    photos: [
      './images/drive/drive_15aPKNIhmX3J.jpg',
      './images/drive/drive_12wAxBsuVCpz.jpg',
    ],
  },
  {
    id: 'drive-thanks-press-2025',
    orderDate: '2025-03-18T00:00:00',
    dateLabel: {
      en: 'March 18, 2025',
      ar: '١٨ مارس ٢٠٢٥',
    },
    studentOrTeam: {
      en: 'Participating Students & Psychological Counseling Specialist Mrs. Nafisa El-Morsy Abu El-Abbas',
      ar: 'طالبات المدرسة والأستاذة نفيسة المرسي أبو العباس (أخصائي كبير تربية نفسية)',
    },
    competitionName: {
      en: '"Thanks Is Not Enough" — Psychological Counseling & School Press Initiative',
      ar: 'مبادرة "شكراً متكفيش" — التربية النفسية والصحافة المدرسية',
    },
    technologyField: {
      en: 'Educational Press & Psychological Support',
      ar: 'الصحافة المدرسية والتربية النفسية',
    },
    awardPosition: {
      en: 'Educational Press Showcase',
      ar: 'نشاط صحفي وتربوي متميز',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'Psychological Counseling Department — Martyr Ahmed Hassan Ghoneim Secondary School for Girls',
      ar: 'قسم التربية النفسية بمدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات',
    },
    evidenceDescription: {
      en: 'Students with Mrs. Nafisa El-Morsy Abu El-Abbas presenting printed school journalism publications beneath the appreciation initiative courtyard banner.',
      ar: 'مشاركة طالبات المدرسة مع أ/ نفيسة المرسي أبو العباس في عرض مطبوعات الصحافة المدرسية والتربية النفسية.',
    },
    photos: ['./images/drive/drive_1rKjZ37JQuv8.jpg'],
  },
  {
    id: 'drive-directorate-honors-2024',
    orderDate: '2024-04-28T00:00:00',
    dateLabel: {
      en: 'April 28, 2024',
      ar: '٢٨ أبريل ٢٠٢٤',
    },
    studentOrTeam: {
      en: 'Honored Students (incl. Wafaa Amr Mohamed) & School Administration',
      ar: 'طالبات المدرسة المكرمات وإدارة المدرسة وهيئة الإشراف',
    },
    competitionName: {
      en: 'Dakahlia Directorate & West Mansoura Certificate & Recognition Shield Presentation',
      ar: 'حفل تكريم وتسليم شهادات المديرية والإدارة التعليمية ودرع الإهداء',
    },
    technologyField: {
      en: 'Student Activities & Directorate Recognition',
      ar: 'الأنشطة الطلابية وتكريم الإدارة والمديرية',
    },
    awardPosition: {
      en: 'Directorate Certificates & Commemorative Shield',
      ar: 'شهادات تقدير رسمية ودرع إهداء',
    },
    classification: 'school-activity',
    levelKey: 'governorate',
    competitionLevel: {
      en: 'Governorate & Administration Level',
      ar: 'مستوى المحافظة والإدارة التعليمية',
    },
    organizingInstitution: {
      en: 'Dakahlia Directorate of Education & West Mansoura Educational Administration',
      ar: 'مديرية التربية والتعليم بالدقهلية وإدارة غرب المنصورة التعليمية',
    },
    evidenceDescription: {
      en: 'Stage presentation of stamped Dakahlia Directorate certificates and courtyard celebration with honored students and commemorative recognition shield.',
      ar: 'تكريم الطالبات بشهادات التقدير الرسمية على المنصة والاحتفاء بدرع الإهداء في فناء المدرسة.',
    },
    photos: ['./images/drive/drive_1liPxCNnuutw.jpg', './images/drive/drive_1zVfa3tXrMbV.jpg'],
  },
  {
    id: 'drive-multaqa-fikri-2024',
    orderDate: '2024-03-13T00:00:00',
    dateLabel: {
      en: '2023/2024 · March 13, 2024',
      ar: 'العام الدراسي ٢٠٢٣ / ٢٠٢٤ · ١٣ مارس ٢٠٢٤',
    },
    studentOrTeam: {
      en: 'Wafaa Amr Mohamed Mohamed Gabr (West Mansoura Representative)',
      ar: 'الطالبة وفاء عمرو محمد محمد جبر (إدارة غرب المنصورة)',
    },
    competitionName: {
      en: 'Intellectual Forum Competition for Secondary Girls 2023/2024',
      ar: 'مسابقة الملتقى الفكري للمرحلة الثانوية بنات للعام الدراسي ٢٠٢٣ / ٢٠٢٤',
    },
    technologyField: {
      en: 'Intellectual Inquiry, Research & Cultural Debate',
      ar: 'البحث العلمي والفكري والثقافة العامة',
    },
    awardPosition: {
      en: '1st Place Governorate Level',
      ar: 'المركز الأول على مستوى محافظة الدقهلية',
    },
    classification: 'victory',
    levelKey: 'governorate',
    competitionLevel: {
      en: 'Governorate Level (Dakahlia)',
      ar: 'مستوى محافظة الدقهلية',
    },
    organizingInstitution: {
      en: 'Dakahlia Directorate of Education — Social Work Office & General Directorate of Services & Activities (Mr. Nasser Shehata, Mr. Ahmed Waly, Mr. Hazem El-Alfy)',
      ar: 'مديرية التربية والتعليم بالدقهلية — مكتب الخدمة الاجتماعية والإدارة العامة للخدمات والأنشطة (أ/ ناصر شحاتة، أ/ أحمد والي، أ/ حازم إبراهيم الألفي)',
    },
    evidenceDescription: {
      en: 'Official Dakahlia Directorate Social Work congratulatory poster honoring Wafaa Amr Mohamed Mohamed Gabr (West Mansoura) for 1st Place across the Governorate.',
      ar: 'تهنئة رسمية من مديرية التربية والتعليم بالدقهلية للطالبة وفاء عمرو محمد محمد جبر بعد فوزها بالمركز الأول على مستوى المحافظة.',
    },
    photos: ['./images/drive/drive_1NlK6xK3ejev.jpg'],
  },
  {
    id: 'drive-100m-trees-2024',
    orderDate: '2024-03-05T00:00:00',
    dateLabel: {
      en: 'March 5, 2024',
      ar: '٥ مارس ٢٠٢٤',
    },
    studentOrTeam: {
      en: 'School Student Union & Participating Students',
      ar: 'طالبات الاتحادات الطلابية والمشاركات بالمدرسة',
    },
    competitionName: {
      en: 'Student Union Appreciation Ceremony & Presidential "100 Million Trees" Initiative',
      ar: 'تكريم الاتحادات الطلابية ومبادرة رئيس الجمهورية مشروع ١٠٠ مليون شجرة',
    },
    technologyField: {
      en: 'Environmental Sustainability & Student Union Engagement',
      ar: 'الاستدامة البيئية ونشاط الاتحادات الطلابية',
    },
    awardPosition: {
      en: 'Student Union Appreciation Certificates',
      ar: 'شهادات تقدير للطالبات المشاركات',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School & National Initiative',
      ar: 'مستوى المدرسة والمبادرات القومية',
    },
    organizingInstitution: {
      en: 'Student Union Supervision & West Mansoura Educational Administration',
      ar: 'الاتحادات الطلابية بمدرسة الشهيد أحمد حسن غنيم بإدارة غرب المنصورة التعليمية',
    },
    evidenceDescription: {
      en: 'Participating students and supervisors receiving framed appreciation certificates beneath the courtyard banner for the Presidential 100 Million Trees initiative.',
      ar: 'تكريم طالبات الاتحادات الطلابية بشهادات التقدير أمام لافتة مبادرة رئيس الجمهورية مشروع ١٠٠ مليون شجرة.',
    },
    photos: ['./images/drive/drive_17EjSnporOt_.jpg'],
  },
  {
    id: 'drive-dawy-2023',
    orderDate: '2023-11-23T00:00:00',
    dateLabel: {
      en: 'November 23, 2023',
      ar: '٢٣ نوفمبر ٢٠٢٣',
    },
    studentOrTeam: {
      en: 'Participating Students & Supervision Team',
      ar: 'طالبات المدرسة وهيئة الإشراف',
    },
    competitionName: {
      en: '"Baladna... Amana" & "Journey of Achievement" under the Dawy National Empowerment Initiative',
      ar: 'فعاليات "بلدنا أمانة" و"رحلة الإنجاز" ضمن المبادرة الوطنية دوي لتمكين الجنسين',
    },
    technologyField: {
      en: 'Youth Empowerment & Egyptian Family Development',
      ar: 'تمكين الفتيات والمشروع القومي لتنمية الأسرة المصرية',
    },
    awardPosition: {
      en: 'National Initiative School Showcase',
      ar: 'مشاركة مدرسية في المبادرة الوطنية',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'National Initiative Showcase',
      ar: 'مشاركة ضمن مبادرة وطنية',
    },
    organizingInstitution: {
      en: 'Egyptian Family Development Project / National Council for Women (Dawy Initiative) & School Administration',
      ar: 'مشروع تنمية الأسرة المصرية والمبادرة الوطنية دوي وإدارة المدرسة',
    },
    evidenceDescription: {
      en: 'Students and faculty presenting project banners for "Journey of Achievement" and "Baladna... Amana" in the Principal’s office.',
      ar: 'عرض الطالبات وهيئة الإشراف للافتتي "رحلة الإنجاز" و"بلدنا أمانة" ضمن المبادرة الوطنية دوي لتمكين الفتيات.',
    },
    photos: ['./images/drive/drive_15kWg4n02zXV.jpg'],
  },
  {
    id: 'drive-delegation-2023',
    orderDate: '2023-11-13T00:00:00',
    dateLabel: {
      en: 'November 13, 2023',
      ar: '١٣ نوفمبر ٢٠٢٣',
    },
    studentOrTeam: {
      en: 'School Reception & Student Delegation',
      ar: 'وفد طالبات الاستقبال وإدارة المدرسة',
    },
    competitionName: {
      en: 'Official School Delegation & Guest Reception Ceremony',
      ar: 'استقبال القيادات والوفود الرسمية بالمدرسة',
    },
    technologyField: {
      en: 'Student Leadership & Civic Representation',
      ar: 'القيادة الطلابية والاستقبال الرسمي',
    },
    awardPosition: {
      en: 'Official School Representation',
      ar: 'تمثيل طلابي وفعالية استقبال رسمية',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls',
      ar: 'أسرة مدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات',
    },
    evidenceDescription: {
      en: 'Student delegation in formal crimson-white-black school sashes welcoming visiting educational leadership with Egyptian flags.',
      ar: 'طالبات المدرسة بأوشحة الترحيب وأعلام مصر أثناء استقبال السادة الضيوف والقيادات التعليمية.',
    },
    photos: ['./images/drive/drive_1RPnjnOtG-Yx.jpg', './images/drive/drive_1lRii4mJm5j7.jpg'],
  },
  {
    id: 'drive-ylf-leaders-republic',
    orderDate: '0000-03-01T00:00:00',
    dateLabel: {
      en: 'Port Said Sector Finals',
      ar: 'نهائيات قطاع بورسعيد',
    },
    studentOrTeam: {
      en: 'Iman Ahmed Fawzy El-Sherbiny (Social Committee Chair)',
      ar: 'الطالبة إيمان أحمد فوزي الشربيني (مقررة اللجنة الاجتماعية بالاتحاد الطلابي)',
    },
    competitionName: {
      en: 'Students Union Leaders Program — Republic Finals (YLF)',
      ar: 'المسابقة النهائية لبرنامج قادة مدارس الجمهورية (اتحاد الطلاب)',
    },
    technologyField: {
      en: 'Student Union Leadership, Social Entrepreneurship & Civic Initiatives',
      ar: 'القيادة الطلابية ومبادرات اللجان الاجتماعية والعمل المجتمعي',
    },
    awardPosition: {
      en: '1st Place Republic — Social Committee Initiative',
      ar: 'المركز الأول على مستوى الجمهورية (مبادرة اللجنة الاجتماعية)',
    },
    classification: 'victory',
    levelKey: 'national',
    competitionLevel: {
      en: 'National / Republic Level',
      ar: 'مستوى الجمهورية',
    },
    organizingInstitution: {
      en: 'Youth Leaders Foundation (YLF) with UNICEF, EU-funded, under Ministries of Education & Social Solidarity and National Council for Women; supervised by Mrs. Hala Hafez & Mrs. Abeer Abu Arab under Principal Mrs. Hasnaa Hussein',
      ar: 'مؤسسة شباب القادة بالشراكة مع اليونيسيف وبتمويل الاتحاد الأوروبي ورعاية وزارتي التعليم والتضامن والمجلس القومي للمرأة؛ إشراف أ/ هالة حافظ وأ/ عبير أبو عرب ورعاية أ/ حسناء حسين',
    },
    evidenceDescription: {
      en: 'Awarding of the crystal shield inscribed with 1st Place Republic for the Social Committee Initiative at the Port Said Sector finals alongside the Dakahlia student delegation.',
      ar: 'تتويج الطالبة بدرع المركز الأول على مستوى الجمهورية لمبادرة اللجنة الاجتماعية خلال نهائيات قطاع بورسعيد.',
    },
    photos: ['./images/drive/drive_1oB9sIk-IH1f.jpg', './images/drive/drive_1Rn06LKN8zuq.jpg'],
  },
  {
    id: 'drive-monodrama-governorate',
    orderDate: '0000-02-15T00:00:00',
    dateLabel: {
      en: 'Governorate Theater Finals',
      ar: 'نهائيات المسرح بالمحافظة',
    },
    studentOrTeam: {
      en: 'Nada Khaled Ahmed',
      ar: 'الطالبة ندى خالد أحمد',
    },
    competitionName: {
      en: 'Monodrama Theater Competition',
      ar: 'مسابقة المونودراما المسرحية',
    },
    technologyField: {
      en: 'Theatrical Arts & Solo Dramatic Performance',
      ar: 'المسرح المدرسي وفن المونودراما',
    },
    awardPosition: {
      en: '2nd Place Governorate Level & Qualified for Republic Finals',
      ar: 'المركز الثاني على مستوى المحافظة والتصعيد لمستوى الجمهورية',
    },
    classification: 'victory',
    levelKey: 'governorate',
    competitionLevel: {
      en: 'Governorate Level · Republic Qualifier',
      ar: 'مستوى المحافظة (متأهلة للجمهورية)',
    },
    organizingInstitution: {
      en: 'School Theater Department (Theater Specialist: Mrs. Shaimaa Youssef)',
      ar: 'النشاط المسرحي بالمدرسة (أخصائي المسرح الأستاذة شيماء يوسف) وتوجيه المسرح بالمديرية',
    },
    evidenceDescription: {
      en: 'Student Nada Khaled Ahmed alongside Theater Specialist Mrs. Shaimaa Youssef and the Governorate judging panel following her qualification to the Republic finals.',
      ar: 'فوز الطالبة ندى خالد أحمد بالمركز الثاني على مستوى المحافظة والتصعيد للجمهورية بإشراف أخصائية المسرح أ/ شيماء يوسف.',
    },
    photos: ['./images/drive/drive_1CAJfiRU7LlQ.jpg', './images/drive/drive_1WJIeYyIsiuK.jpg'],
  },
  {
    id: 'drive-english-magazine',
    orderDate: '0000-01-15T00:00:00',
    dateLabel: {
      en: 'Academic Showcase',
      ar: 'عرض النشاط الأكاديمي',
    },
    studentOrTeam: {
      en: 'Class 1/6 Students',
      ar: 'طالبات الصف الأول الثانوي (فصل ١/٦)',
    },
    competitionName: {
      en: '"The English World Museum" Creative English Language Magazine',
      ar: 'نشاط مجلة اللغة الإنجليزية "متحف عالم الإنجليزية"',
    },
    technologyField: {
      en: 'English Language, Creative Writing & Exhibition Design',
      ar: 'اللغة الإنجليزية والكتابة الإبداعية وتصميم المجلات المدرسية',
    },
    awardPosition: {
      en: 'Featured Department Project',
      ar: 'مشروع إبداعي متميز لقسم اللغة الإنجليزية',
    },
    classification: 'school-activity',
    levelKey: 'school',
    competitionLevel: {
      en: 'School Level',
      ar: 'مستوى المدرسة',
    },
    organizingInstitution: {
      en: 'English Department — Supervised by Teacher Mrs. Suzan Abdel Fattah & Supervisor Mr. Mohamed El-Sawy',
      ar: 'قسم اللغة الإنجليزية — إشراف الأستاذة سوزان عبد الفتاح وموجه المادة الأستاذ محمد السوي بحضور مديرة المدرسة',
    },
    evidenceDescription: {
      en: 'Class 1/6 students presenting "The English World Museum" interactive magazine board before School Principal Mrs. Hasnaa Hussein and English Supervision.',
      ar: 'طالبات فصل ١/٦ يعرضن مجلة "The English World Museum" بمكتب مديرة المدرسة بحضور موجه اللغة الإنجليزية أ/ محمد السوي ومعلمة المادة أ/ سوزان عبد الفتاح.',
    },
    photos: ['./images/drive/drive_17sHBWj3Yz9a.jpg'],
  },
];

export const SCHOOL_ANNOUNCEMENTS = [
  {
    id: 'post-1',
    date: '2026-12-03',
    title: {
      en: 'Morning Broadcast on Industrial Arts & Fretwork Woodcraft',
      ar: 'إذاعة برنامج عن المجال الصناعي وفن الأركت',
    },
    message: {
      en: 'A morning assembly program on Industrial Arts was presented under the supervision of Senior Teacher Mrs. Nagwa Saber, featuring Quran recitation, Hadith, wisdom, and a segment on fretwork art ("Fan Al-Arket"), attended by Vice Principals Mrs. Hweidy Halim, Mrs. Iman Mostafa, and Mrs. Gilan El-Selkawy, prepared by the Educational Media Team headed by Mrs. Naglaa El-Desouky under School Principal Mrs. Hasnaa Hussein.',
      ar: 'تم تقديم إذاعة مدرسية عن المجال الصناعي تحت إشراف أ/ نجوى صابر معلم كبير مجال صناعي متضمنة فقرات متنوعة من القرآن الكريم والحديث الشريف والحكمة وكلمة عن فن الأركت، بحضور وكيلات المدرسة الأستاذة هويدي حليم والأستاذة إيمان مصطفى والأستاذة جيلان السلكاوي، وإعداد أسرة الإعلام التربوي برئاسة الأستاذة نجلاء الدسوقي ورعاية مديرة المدرسة الأستاذة الفضلى حسناء حسين.',
    },
    photos: [
      './images/fb/post_1_album_1.jpg',
      './images/fb/post_1_album_2.jpg',
      './images/fb/post_1_album_3.jpg',
      './images/fb/post_1_album_4.jpg',
    ],
  },
];

export const HISTORY_MILESTONES = [
  {
    year: '1986 (1406 AH)',
    title: {
      en: 'Founding of Mansoura New Secondary School for Girls',
      ar: 'تأسيس مدرسة المنصورة الثانوية الجديدة بنات',
    },
    details: {
      en: 'Established in 1986 (1406 AH) in First Mansoura District under the Dakahlia Directorate of Education to serve young women with rigorous public secondary education.',
      ar: 'تأسست المدرسة عام ١٤٠٦ هـ / ١٩٨٦ م بحي أول المنصورة تحت مظلة مديرية التربية والتعليم بالدقهلية باسم مدرسة المنصورة الثانوية الجديدة بنات.',
    },
  },
  {
    year: 'Official Legacy Name',
    title: {
      en: 'Martyr Lt. Col. Ahmed Hassan Rashad Ghoneim Secondary School for Girls',
      ar: 'تخليد اسم الشهيد المقدم أحمد حسن رشاد غنيم',
    },
    details: {
      en: 'Renamed in honor of Martyr Lt. Col. Ahmed Hassan Rashad Ghoneim, with a permanent courtyard mural and gate monument at 28 Al-Hendawi Street off Gehan Street Extension, opposite Mansoura University Stadium.',
      ar: 'حملت المدرسة اسم الشهيد المقدم أحمد حسن رشاد غنيم تخليداً لتضحيته، وتزدان بوابة المدرسة وفناؤها بجدارية الشهيد في ٢٨ شارع الهنداوي المتفرع من امتداد شارع جيهان أمام استاد جامعة المنصورة.',
    },
  },
  {
    year: 'Republic & Global Honors',
    title: {
      en: 'National, Republic & International Distinction (2023–2026)',
      ar: 'سجل التفوق على مستوى الجمهورية والعالم (٢٠٢٣ – ٢٠٢٦)',
    },
    details: {
      en: 'Students have earned 1st Place Republic & 11th Worldwide (Gold Award) in the 2025 VANDA Science Olympiad, 1st Place Republic in Students Union Leaders (YLF / UNICEF), 1st Place Republic Gold in Deadlift Powerlifting (June 2025), 1st Place Governorate in the 2023/2024 Intellectual Forum, and 2nd Place Governorate advancing to Republic finals in Monodrama.',
      ar: 'حصدت طالبات المدرسة الميدالية الذهبية (الأول جمهوري والحادي عشر عالمياً) في أولمبياد فاندا للعلوم ٢٠٢٥، والمركز الأول جمهوري في قادة مدارس الجمهورية (YLF)، وذهبية الجمهورية في القوة البدنية ٢٠٢٥، والأول محافظة في الملتقى الفكري ٢٠٢٣/٢٠٢٤، والثاني محافظة في المونودراما.',
    },
  },
  {
    year: 'Academic Transformation',
    title: {
      en: 'TOFAS / QUREO Programming & AI Readiness & Active Media Teams',
      ar: 'تفعيل اختبارات البرمجة والذكاء الاصطناعي وبرامج الإعلام التربوي',
    },
    details: {
      en: 'Under School Principal Mrs. Hasnaa Hussein and Vice Principals Mrs. Hweidy Halim, Mrs. Iman Mostafa, and Mrs. Gilan El-Selkawy, the school administers Grade 10 TOFAS / QUREO Programming & AI exams (Dec 14, 2026), hosts Educational Administration Equal Opportunities seminars (Nov 23, 2026), and runs daily Educational Media & Industrial Arts programs.',
      ar: 'تحت قيادة مديرة المدرسة الأستاذة حسناء حسين والوكيلات، تعقد المدرسة اختبارات البرمجة والذكاء الاصطناعي (TOFAS / QUREO) للصف الأول الثانوي وتستضيف ندوات تكافؤ الفرص وبرامج الإعلام التربوي والمجال الصناعي.',
    },
  },
];

export const STAFF_DEPARTMENTS = [
  {
    id: 'leadership',
    name: { en: 'School Leadership & Student Affairs', ar: 'القيادة المدرسية وشئون الطالبات' },
    items: {
      en: [
        'School Principal & Head of Student Academic Counseling: Mrs. Hasna Husen (Hasnaa Hussein) — hasnahusen@mansourasecgirls.school',
        'Vice Principal: Mrs. Hweidy Halim',
        'Vice Principal & Student Affairs: Mrs. Iman Mostafa',
        'Vice Principal: Mrs. Gilan El-Selkawy',
      ],
      ar: [
        'مديرة المدرسة ورئيسة الإرشاد الأكاديمي: الأستاذة حسناء حسين — hasnahusen@mansourasecgirls.school',
        'وكيلة المدرسة: الأستاذة هويدي حليم',
        'وكيلة المدرسة وشئون الطالبات: الأستاذة إيمان مصطفى',
        'وكيلة المدرسة: الأستاذة جيلان السلكاوي',
      ],
    },
  },
  {
    id: 'media-industrial-arts',
    name: { en: 'Educational Media, Theater & Industrial Arts', ar: 'الإعلام التربوي والمسرح والمجال الصناعي' },
    items: {
      en: [
        'Head of Educational Media Department: Mrs. Naglaa El-Desouky',
        'Senior Industrial Arts Teacher: Mrs. Nagwa Saber',
        'School Theater Specialist: Mrs. Shaimaa Youssef',
      ],
      ar: [
        'رئيس قسم الإعلام التربوي: الأستاذة نجلاء الدسوقي',
        'معلم كبير مجال صناعي: الأستاذة نجوى صابر',
        'أخصائي المسرح بالمدرسة: الأستاذة شيماء يوسف',
      ],
    },
  },
  {
    id: 'social-counseling',
    name: { en: 'Social Education & Psychological Counseling', ar: 'التربية الاجتماعية والتربية النفسية' },
    items: {
      en: [
        'Social Education Specialist: Mrs. Hala Hafez',
        'Social Education Specialist: Mrs. Abeer Abu Arab',
        'Senior Psychological Counseling Specialist: Mrs. Nafisa El-Morsy Abu El-Abbas',
      ],
      ar: [
        'التربية الاجتماعية: الأستاذة هالة حافظ',
        'التربية الاجتماعية: الأستاذة عبير أبو عرب',
        'أخصائي كبير تربية نفسية: الأستاذة نفيسة المرسي أبو العباس',
      ],
    },
  },
  {
    id: 'languages-humanities',
    name: { en: 'Languages & Academic Departments', ar: 'اللغات والأقسام الدراسية' },
    items: {
      en: [
        'English Language Supervision: Mr. Mohamed El-Sawy',
        'English Language Faculty: Mrs. Suzan Abdel Fattah',
        'Sciences, Mathematics, Arabic & Humanities Secondary Tracks',
      ],
      ar: [
        'إشراف اللغة الإنجليزية: الأستاذ محمد السوي',
        'معلمة اللغة الإنجليزية: الأستاذة سوزان عبد الفتاح',
        'أقسام العلوم والرياضيات واللغة العربية والمواد الأدبية بالثانوية العامة',
      ],
    },
  },
];

export const VISION_MISSION = {
  vision: {
    en: 'To cultivate an inspiring, high-performing educational community under the West Mansoura Educational Administration that combines General Secondary academic rigor, national & international Olympiad excellence, digital literacy, and national values.',
    ar: 'بناء مجتمع تعليمي رائد بإدارة غرب المنصورة التعليمية يجمع بين التفوق في المرحلة الثانوية العامة، والتمكن التكنولوجي، والتميز في الأولمبياد العلمية والمسابقات القومية، وترسيخ القيم الوطنية.',
  },
  mission: {
    en: 'Under the motto "Together We Meet to Rise", our mission is to prepare young women for General Secondary excellence, university readiness, student leadership, and creative co-curricular achievement.',
    ar: 'تحت شعار "معاً نلتقي لنرتقي"، تلتزم المدرسة بإعداد طالبات متميزات علمياً وثقافياً، قادرات على التفوق في الثانوية العامة والالتحاق بالكليات الجامعية والقيادة الطلابية.',
  },
};

export interface SchoolProfileHighlight {
  id: string;
  icon: 'school' | 'curriculum' | 'students' | 'ratio';
  title: BilingualText;
  body: BilingualText;
}

export const SCHOOL_PROFILE_HIGHLIGHTS: SchoolProfileHighlight[] = [
  {
    id: 'heritage-location',
    icon: 'school',
    title: {
      en: 'Mansoura Heritage & Academic Excellence',
      ar: 'موقع المدرسة وتاريخها العريق بالمنصورة',
    },
    body: {
      en: 'Martyr Lt. Col. Ahmed Hassan Ghoneim Secondary School for Girls is located in Mansoura, Dakahlia, one of Egypt’s most vibrant educational hubs. Established in 1986, the school has a long-standing legacy of excellence and leadership in academic education.',
      ar: 'تقع مدرسة الشهيد المقدم أحمد حسن غنيم الثانوية بنات في مدينة المنصورة بمحافظة الدقهلية، إحدى أعرق البيئات التعليمية في مصر. تأسست المدرسة عام ١٩٨٦ م، وتتمتع بإرث ممتد من التميز والريادة في التعليم الأكاديمي.',
    },
  },
  {
    id: 'national-system',
    icon: 'curriculum',
    title: {
      en: 'Thanaweya Amma National Curriculum',
      ar: 'نظام الثانوية العامة المصرية المعتمد',
    },
    body: {
      en: 'The school follows the Thanaweya Amma system (Egyptian General Secondary Education Certificate) that prepares students for the national examinations, which determine university placement. As a national-only system, we do not offer any special curricula such as the IGCSE System, American System, International Baccalaureate (IB), or Advanced Placement (AP).',
      ar: 'تتبع المدرسة نظام الثانوية العامة المصرية الذي يؤهل الطالبات للامتحانات القومية الموحدة لتحديد القبول الجامعي. وبصفتها مدرسة وطنية، لا تقدم المدرسة أي مناهج دولية خاصة مثل النظام البريطاني أو الأمريكي أو البكالوريا الدولية أو البرامج المتقدمة.',
    },
  },
  {
    id: 'student-cohort',
    icon: 'students',
    title: {
      en: 'Secondary Student Body (5,400 Students)',
      ar: 'تعداد طالبات المرحلة الثانوية (٥٬٤٠٠ طالبة)',
    },
    body: {
      en: 'Serving a total enrollment of 5,400 students across all three secondary levels, each grade level (Grades 10, 11, and 12) includes 1,800 students.',
      ar: 'تضم المدرسة إجمالي ٥٬٤٠٠ طالبة موزعات على الصفوف الثانوية الثلاثة، بواقع ١٬٨٠٠ طالبة في كل صف دراسي (الأول والثاني والثالث الثانوي).',
    },
  },
  {
    id: 'diversity-ratio',
    icon: 'ratio',
    title: {
      en: 'Supportive Learning Environment',
      ar: 'بيئة تعليمية داعمة',
    },
    body: {
      en: 'The student body consists entirely of Egyptian nationals, and is diverse in religious background, including both Muslim (majority) and Christian (minority) students, fostering individualized instruction and a supportive learning environment for all students.',
      ar: 'يتكون مجتمع الطالبات بالكامل من الجنسية المصرية في نسيج متنوع يضم المسلمات والمسيحيات، بما يعزز التعليم الفردي ويهيئ بيئة تعليمية داعمة لجميع الطالبات.',
    },
  },
];

export const ACADEMIC_SKILLS = [
  {
    title: { en: 'General Secondary & Olympiad Excellence', ar: 'التفوق الدراسي والأولمبياد العلمية' },
    description: {
      en: 'Ministry of Education Grades 10–12 instruction complemented by scientific & intellectual competitions including VANDA Science Gold (1st Republic / 11th World) and the Intellectual Forum.',
      ar: 'تدريس مناهج الثانوية العامة عبر الصفوف الثلاثة مع تأهيل المتفوقات للأولمبياد العلمية والملتقى الفكري (الأول جمهوري بفاندا ٢٠٢٥ والأول محافظة بالملتقى الفكري).',
    },
  },
  {
    title: { en: 'Languages, Media, Theater & Industrial Arts', ar: 'اللغات والإعلام والمسرح والمجال الصناعي' },
    description: {
      en: 'Creative English magazines ("The English World Museum"), morning Educational Media broadcasts, Governorate-ranked Monodrama theater, and wooden fretwork crafts ("Fan Al-Arket").',
      ar: 'مجلة عالم الإنجليزية، وبرامج الإعلام التربوي الصباحية، ومنافسات المونودراما المسرحية، ومشغولات فن الأركت بالمجال الصناعي.',
    },
  },
];

export const SECONDARY_COURSES = [
  { course: { en: 'Arabic Language', ar: 'اللغة العربية' }, track: { en: 'Core (All Grades)', ar: 'أساسي (كل الصفوف)' }, grade: '10 · 11 · 12' },
  { course: { en: 'English (First Foreign Language)', ar: 'اللغة الإنجليزية (لغة أولى)' }, track: { en: 'Core & Creative Magazine', ar: 'أساسي + مجلة الفصل' }, grade: '10 · 11 · 12' },
  { course: { en: 'Second Foreign Language', ar: 'اللغة الأجنبية الثانية' }, track: { en: 'Core / Elective', ar: 'مادة لغات' }, grade: '10 · 11 · 12' },
  { course: { en: 'Mathematics (Pure & Applied)', ar: 'الرياضيات (البحتة والتطبيقية)' }, track: { en: 'Grade 10 / Math Track', ar: 'الصف الأول / علمي رياضة' }, grade: '10 · 11 · 12' },
  { course: { en: 'Physics & Chemistry', ar: 'الفيزياء والكيمياء' }, track: { en: 'Grade 10 / Scientific', ar: 'الصف الأول / الشعبة العلمية' }, grade: '10 · 11 · 12' },
  { course: { en: 'Biology & Geology', ar: 'الأحياء والجيولوجيا' }, track: { en: 'Scientific (Science)', ar: 'علمي علوم' }, grade: '10 · 11 · 12' },
  { course: { en: 'History, Geography, Philosophy & Psychology', ar: 'التاريخ والجغرافيا والفلسفة وعلم النفس' }, track: { en: 'Literary Track', ar: 'الشعبة الأدبية' }, grade: '10 · 11 · 12' },
  { course: { en: 'Industrial Arts (Fretwork Woodcraft)', ar: 'المجال الصناعي (فن الأركت)' }, track: { en: 'Practical / Co-curricular', ar: 'تطبيقي وأنشطة' }, grade: '10 · 11' },
];

export const ASSESSMENT_SYSTEM = [
  { component: { en: 'Semester Examinations', ar: 'امتحانات الفصلين الدراسيين' }, scope: { en: 'Grades 10 & 11 (Transfer Grades)', ar: 'الصفان الأول والثاني الثانوي' } },
  { component: { en: 'Monthly & Practical Evaluations', ar: 'التقييمات الشهرية والأنشطة العملية' }, scope: { en: 'Grades 10 & 11 Continuous Assessment', ar: 'أعمال السنة والأنشطة التربوية' } },
  { component: { en: 'National Thanaweya Amma Exams', ar: 'امتحانات شهادة الثانوية العامة' }, scope: { en: 'Grade 12 (Ministry Unified)', ar: 'الصف الثالث الثانوي (مركزي)' } },
  { component: { en: 'Attendance & Conduct Distinction', ar: 'الانتظام في الحضور والسلوك المتميز' }, scope: { en: 'Zero-Absence Morning Assembly Honors', ar: 'تكريم المنتظمات في الحضور وطابور الصباح' } },
];

export const PROGRAMS_DATA = [
  {
    title: {
      en: 'TOFAS / QUREO Programming & Artificial Intelligence Assessment',
      ar: 'اختبار البرمجة والذكاء الاصطناعي عبر منصة كيرو',
    },
    period: { en: 'Exam Schedule · December 14, 2026', ar: 'موعد الاختبار · ١٤ ديسمبر ٢٠٢٦' },
    description: {
      en: 'Administered inside the school for Grade 10 students from 9:00 AM to 5:00 PM under Dakahlia Directorate Secondary Education and Ministry of Education directives.',
      ar: 'يُعقد داخل المدرسة لطلاب الصف الأول الثانوي من الساعة التاسعة صباحاً حتى الخامسة مساءً بناءً على تعليمات وزارة التربية والتعليم ومديرية الدقهلية.',
    },
  },
  {
    title: {
      en: 'Students Union Leaders Program (YLF / UNICEF) & Dawy Empowerment Initiative',
      ar: 'برنامج قادة مدارس الجمهورية ومبادرة "دوي" و"بلدنا أمانة"',
    },
    period: { en: '1st Place Republic Social Initiative · Port Said Sector', ar: 'المركز الأول جمهوري لمبادرة اللجنة الاجتماعية · قطاع بورسعيد' },
    description: {
      en: 'Student Union empowerment implemented by Youth Leaders Foundation (YLF) with UNICEF, funded by the EU, under the Ministries of Education and Social Solidarity and the National Council for Women.',
      ar: 'برنامج تمكين اتحادات الطلاب المنفذ بمؤسسة شباب القادة بالشراكة مع اليونيسيف وبتمويل الاتحاد الأوروبي ورعاية وزارتي التعليم والتضامن والمجلس القومي للمرأة.',
    },
  },
  {
    title: {
      en: 'Presidential Awareness Seminar: "Together with Awareness We Protect Her"',
      ar: 'ندوة المبادرة الرئاسية "معاً بالوعي نحميها" — تكافؤ الفرص وحقوق الإنسان',
    },
    period: { en: 'November 23, 2026 · West Mansoura Administration', ar: '٢٣ نوفمبر ٢٠٢٦ · قسم تكافؤ الفرص بإدارة غرب المنصورة' },
    description: {
      en: 'Student awareness seminar launched by the National Council for Women addressing digital-era citizenship, countering rumors, and preventing verbal, physical, social, and cyber bullying.',
      ar: 'ندوة توعوية حول تعزيز الوعي في العصر الرقمي، ومواجهة الشائعات المغرضة، والتصدي للتنمر اللفظي والجسدي والاجتماعي والإلكتروني.',
    },
  },
  {
    title: {
      en: 'Academic Field Visits & "100 Million Trees" Civic Sustainability',
      ar: 'الزيارات الجامعية الميدانية ومبادرة "١٠٠ مليون شجرة"',
    },
    period: { en: 'Mansoura University Faculty of Tourism & Hotels · Student Union', ar: 'كلية السياحة والفنادق بجامعة المنصورة · الاتحادات الطلابية' },
    description: {
      en: 'University museum field trips for 20 students led by the Social Education Office alongside Student Union participation in the Presidential 100 Million Trees project.',
      ar: 'زيارة متحف كلية السياحة والفنادق بجامعة المنصورة لـ ٢٠ طالبة، إلى جانب مشاركة الاتحادات الطلابية في مشروع ١٠٠ مليون شجرة.',
    },
  },
];

export const TEAMS_DATA = [
  {
    title: {
      en: 'Student Union & Youth Leaders Team',
      ar: 'اتحاد الطالبات وفريق قادة مدارس الجمهورية',
    },
    description: {
      en: 'Supervised by Social Education specialists Mrs. Hala Hafez and Mrs. Abeer Abu Arab; winner of 1st Place Republic in the YLF Students Union Leaders Social Committee initiative.',
      ar: 'بإشراف أ/ هالة حافظ وأ/ عبير أبو عرب، وفاز بالمركز الأول على مستوى الجمهورية لمبادرة اللجنة الاجتماعية ضمن برنامج قادة مدارس الجمهورية.',
    },
  },
  {
    title: {
      en: 'Educational Media Team',
      ar: 'أسرة الإعلام التربوي والإذاعة المدرسية',
    },
    description: {
      en: 'Headed by Mrs. Naglaa El-Desouky, producing morning assembly broadcasts featuring Quran recitation, Hadith, wisdom, and documentation of school honors.',
      ar: 'برئاسة الأستاذة نجلاء الدسوقي، وتُعنى بإعداد وتقديم برامج الإذاعة المدرسية الصباحية وتوثيق الفعاليات والتكريمات.',
    },
  },
  {
    title: {
      en: 'School Theater & Literary Press Teams',
      ar: 'فريق المسرح المدرسي والصحافة والإبداع باللغة الإنجليزية',
    },
    description: {
      en: 'Includes Ensemble Theatrical Arts (2nd Place Directorate), Monodrama Theater (Mrs. Shaimaa Youssef; 2nd Place Governorate), Psychological Press ("Thanks Is Not Enough", Mrs. Nafisa El-Morsy), and Class 1/6 English Magazine ("The English World Museum").',
      ar: 'يضم فريق الفنون المسرحية (المركز الثاني مديرية) والمونودراما بإشراف أ/ شيماء يوسف، ونشاط الصحافة والتربية النفسية ("شكراً متكفيش" أ/ نفيسة المرسي)، ومجلة اللغة الإنجليزية "متحف عالم الإنجليزية".',
    },
  },
  {
    title: {
      en: 'Industrial Arts Workshop',
      ar: 'جماعة المجال الصناعي',
    },
    description: {
      en: 'Handcrafted wooden fretwork ("Fan Al-Arket") and creative applied arts supervised by Senior Teacher Mrs. Nagwa Saber.',
      ar: 'مشغولات فن الأركت الخشبية والأعمال التطبيقية الإبداعية بإشراف الأستاذة نجوى صابر معلم كبير مجال صناعي.',
    },
  },
  {
    title: {
      en: 'Scientific Research & Integrated Sciences Team',
      ar: 'فريق البحث العلمي والعلوم المتكاملة',
    },
    description: {
      en: 'Student researchers supervised by Integrated Sciences teacher Mrs. Zainab Mansour, organizing scientific seminars and 3D environmental cycle projects exploring sustainable technology for agricultural soil and air quality.',
      ar: 'فريق البحث العلمي بإشراف الأستاذة زينب منصور معلمة العلوم المتكاملة، ويعمل على إعداد الندوات العلمية ومجسمات الدورات البيئية وتوظيف التكنولوجيا الحديثة لصالح التربة الزراعية والهواء الجوي.',
    },
  },
];

export const EVENTS_DATA = [
  {
    title: {
      en: 'Grade 10 Programming & AI Assessment (TOFAS / QUREO)',
      ar: 'اختبار مادة البرمجة والذكاء الاصطناعي للصف الأول الثانوي',
    },
    date: { en: 'December 14, 2026 · 9:00 AM – 5:00 PM', ar: 'الإثنين ١٤ ديسمبر ٢٠٢٦ · ٩ صباحاً – ٥ مساءً' },
    description: {
      en: 'On-campus digital assessment administered via the QUREO platform inside the school in accordance with Ministry of Education and Dakahlia Secondary Education directives.',
      ar: 'عقد اختبار مادة البرمجة والذكاء الاصطناعي عبر منصة كيرو داخل المدرسة وفق تعليمات وزارة التربية والتعليم ومديرية الدقهلية.',
    },
  },
  {
    title: {
      en: 'Industrial Arts & Fretwork Morning Program',
      ar: 'إذاعة برنامج المجال الصناعي وفن الأركت',
    },
    date: { en: 'December 3, 2026', ar: 'الخميس ٣ ديسمبر ٢٠٢٦' },
    description: {
      en: 'Presented by the Educational Media Team (Head: Mrs. Naglaa El-Desouky) under Senior Industrial Arts Teacher Mrs. Nagwa Saber, attended by School Principal Mrs. Hasnaa Hussein and Vice Principals.',
      ar: 'برنامج إذاعي متكامل عن المجال الصناعي وفن الأركت بإشراف الأستاذة نجوى صابر وإعداد أسرة الإعلام التربوي برئاسة الأستاذة نجلاء الدسوقي.',
    },
  },
  {
    title: {
      en: 'Equal Opportunities Seminar: "Together with Awareness We Protect Her"',
      ar: 'ندوة المبادرة الرئاسية "معاً بالوعي نحميها" — تكافؤ الفرص',
    },
    date: { en: 'November 23, 2026', ar: 'الإثنين ٢٣ نوفمبر ٢٠٢٦' },
    description: {
      en: 'West Mansoura Equal Opportunities & Human Rights Division seminar hosted in the school auditorium addressing digital citizenship, countering rumors, and bullying prevention.',
      ar: 'ندوة توعوية بمقر المدرسة بالتعاون مع قسم تكافؤ الفرص وحقوق الإنسان بإدارة غرب المنصورة التعليمية.',
    },
  },
  {
    title: {
      en: 'Scientific Research Seminar: Modern Technology & Environmental Impact',
      ar: 'ندوة فريق البحث العلمي: تأثير التكنولوجيا الحديثة على البيئة',
    },
    date: { en: 'April 15, 2025', ar: '١٥ أبريل ٢٠٢٥' },
    description: {
      en: 'Student-led seminar initiated by Wafaa Amr El-Maghraby under Integrated Sciences teacher Mrs. Zainab Mansour, exploring pros, cons, and sustainable applications of modern technology for agricultural soil and air quality with the School Principal.',
      ar: 'ندوة علمية أعدتها طالبات فريق البحث العلمي بفكرة الطالبة وفاء عمرو المغربي وإشراف أ/ زينب منصور معلمة العلوم المتكاملة، بمشاركة مديرة المدرسة حول الاستفادة من التكنولوجيا لصالح التربة الزراعية والهواء الجوي.',
    },
  },
  {
    title: {
      en: 'West Mansoura Secondary Director Visit: Science Club, Home Economics & Basketball',
      ar: 'زيارة مدير التعليم الثانوي بغرب المنصورة ونادي العلوم والاقتصاد المنزلي',
    },
    date: { en: 'April 13, 2025', ar: '١٣ أبريل ٢٠٢٥' },
    description: {
      en: 'Mrs. Amal Tork visited classrooms, commended Home Economics and Science Club technology-environment models, and attended the Class 1/2 vs. 1/6 basketball match alongside Principal Mrs. Hasnaa Hussein.',
      ar: 'متابعة ميدانية للأستاذة أمل ترك بمرافقة مديرة المدرسة أ/ حسناء حسين شملت حصة الاقتصاد المنزلي ونماذج نادي العلوم ومباراة السلة بين فصلي ١/٢ و ١/٦.',
    },
  },
  {
    title: {
      en: 'Electricity Rationalization & Renewable Energy Symposium',
      ar: 'ندوة ترشيد استهلاك الكهرباء ونشر ثقافة الطاقة المتجددة',
    },
    date: { en: 'April 2025 · School Library', ar: 'أبريل ٢٠٢٥ · مكتبة المدرسة' },
    description: {
      en: 'Clean-energy awareness seminar led by North Delta Electricity Distribution specialists (Eng. Magdy El-Sayed Ismail & Dr. Iman Othman) in cooperation with Directorate coordinator Mrs. Amal El-Husseiny and the School Library.',
      ar: 'ندوة توعوية بمكتبة المدرسة بالتعاون مع شركة شمال الدلتا لتوزيع الكهرباء (م/ مجدي السيد إسماعيل ود/ إيمان عثمان) وتنسيق أ/ أمل الحسيني وأسرة المكتبة.',
    },
  },
  {
    title: {
      en: 'World Autism Awareness Day Educational Brochure (Equal Opportunities Unit)',
      ar: 'إصدار مطوية اليوم العالمي للتوحد — وحدة تكافؤ الفرص',
    },
    date: { en: 'April 2, 2025', ar: '٢ أبريل ٢٠٢٥' },
    description: {
      en: 'Equal Opportunities Unit coordinator Mrs. Dalia El-Sherif and student editors produced an informational brochure raising awareness about autism spectrum characteristics, types, and supportive inclusion.',
      ar: 'إصدار مطوية توعوية بمناسبة اليوم العالمي للتوحد بإشراف منسق وحدة تكافؤ الفرص أ/ داليا الشريف ورعاية مديرة المدرسة أ/ حسناء حسين.',
    },
  },
  {
    title: {
      en: 'Regular Attendance Morning Assembly Honors & Faculty of Tourism Museum Trip',
      ar: 'تكريم المنتظمات في الحضور وزيارة متحف كلية السياحة والفنادق',
    },
    date: { en: 'November 16 & November 19', ar: '١٦ نوفمبر و ١٩ نوفمبر' },
    description: {
      en: 'Educational visit by 20 students to the Mansoura University Faculty of Tourism & Hotels museum and morning assembly ceremony honoring zero-absence students.',
      ar: 'زيارة ٢٠ طالبة لمتحف كلية السياحة والفنادق وتكريم الطالبات المنتظمات في الحضور دون غياب في طابور الصباح.',
    },
  },
];

export const ALUMNI_FACULTIES = [
  {
    id: 'med',
    name: { en: 'Faculty of Medicine', ar: 'كلية الطب البشري' },
    code: 'MED',
    note: {
      en: 'Primary university track pursued by top Science-track General Secondary graduates.',
      ar: 'المسار الجامعي الأبرز لمتفوقات شعبة علمي علوم بالثانوية العامة.',
    },
  },
  {
    id: 'eng',
    name: { en: 'Faculty of Engineering', ar: 'كلية الهندسة' },
    code: 'ENG',
    note: {
      en: 'Destination for Mathematics-track graduates entering civil, electrical, and computer engineering.',
      ar: 'وجهة خريجات شعبة علمي رياضة في التخصصات الهندسية المختلفة.',
    },
  },
  {
    id: 'cis',
    name: { en: 'Computers & Artificial Intelligence', ar: 'الحاسبات والذكاء الاصطناعي' },
    code: 'AI',
    note: {
      en: 'For Science and Mathematics track graduates entering software engineering, data science, and artificial intelligence faculties.',
      ar: 'مسار متميز لخريجات الشعبة العلمية في تخصصات هندسة البرمجيات وعلوم البيانات والذكاء الاصطناعي.',
    },
  },
  {
    id: 'pharm-dent',
    name: { en: 'Pharmacy & Dentistry', ar: 'الصيدلة وطب الأسنان' },
    code: 'PHM',
    note: {
      en: 'Medical and clinical sciences faculties joined by Science-track graduates.',
      ar: 'كليات القطاع الطبي التي تلتحق بها طالبات الشعبة العلمية.',
    },
  },
  {
    id: 'alsun-pol',
    name: { en: 'Economics, Political Science & Al-Alsun', ar: 'الاقتصاد والعلوم السياسية والألسن' },
    code: 'LIT',
    note: {
      en: 'Leading university destinations for Literary-track graduates.',
      ar: 'من أبرز كليات القمة لخريجات الشعبة الأدبية.',
    },
  },
  {
    id: 'media-law',
    name: { en: 'Mass Communication, Law & Education', ar: 'الإعلام والحقوق والتربية' },
    code: 'HUM',
    note: {
      en: 'Preferred faculties for students active in Educational Media and humanities studies.',
      ar: 'وجهة متميزة لنشاطات الإعلام التربوي والعلوم الإنسانية.',
    },
  },
];
