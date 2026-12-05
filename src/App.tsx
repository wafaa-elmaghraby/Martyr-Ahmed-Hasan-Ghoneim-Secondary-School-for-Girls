import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, RoutePath } from './components/Navbar';
import { AboutPages } from './pages/AboutPages';
import { AcademicsPage } from './pages/AcademicsPage';
import { CampusPage } from './pages/CampusPage';
import { ContactPage } from './pages/ContactPage';
import { ExtracurricularPages } from './pages/ExtracurricularPages';
import { HomePage } from './pages/HomePage';
import { Lang, SCHOOL_INFO } from './data/schoolData';

function resolveRoute(rawHash: string): RoutePath {
  const clean = rawHash.replace(/^#/, '').split('#')[0];
  if (clean === '/' || clean === '') return '/';
  if (
    clean === '/counselor' ||
    clean === '/leadership' ||
    clean === '/principal'
  ) {
    return '/counselor';
  }
  if (clean.startsWith('/about')) {
    return '/about';
  }
  if (clean === '/campus' || clean === '/gallery') return '/campus';
  if (clean === '/academics' || clean === '/alumni') return '/academics';
  if (
    clean === '/achievements' ||
    clean === '/competitions' ||
    clean === '/programs' ||
    clean === '/teams' ||
    clean === '/events'
  ) {
    return '/achievements';
  }
  if (clean === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    resolveRoute(window.location.hash)
  );
  const [lang, setLang] = useState<Lang>('en');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPath(resolveRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? `${SCHOOL_INFO.shortBrandTitle.en} | ${SCHOOL_INFO.shortBrandSubtitle.ar}`
        : `${SCHOOL_INFO.shortBrandTitle.ar} | ${SCHOOL_INFO.shortBrandSubtitle.ar}`;
  }, [lang]);

  const navigate = (path: RoutePath) => {
    setCurrentPath(path);
    window.location.hash = path === '/' ? '' : path;
    if (path !== '/counselor') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const renderPage = () => {
    if (currentPath === '/') {
      return <HomePage onNavigate={navigate} lang={lang} />;
    }
    if (currentPath === '/about') {
      return <AboutPages lang={lang} />;
    }
    if (currentPath === '/counselor') {
      return <AboutPages lang={lang} focusLeadership />;
    }
    if (currentPath === '/campus') {
      return <CampusPage lang={lang} />;
    }
    if (currentPath === '/academics') {
      return <AcademicsPage lang={lang} />;
    }
    if (currentPath === '/achievements') {
      return <ExtracurricularPages lang={lang} />;
    }
    return <ContactPage lang={lang} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#212529]">
      <Navbar
        currentPath={currentPath}
        onNavigate={navigate}
        lang={lang}
        onToggleLang={toggleLang}
      />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} lang={lang} />
    </div>
  );
}
