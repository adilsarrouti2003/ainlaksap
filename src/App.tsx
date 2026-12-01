import { useEffect, useState } from 'react';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { TRANSLATIONS } from './i18n/translations';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { ReservePage } from './pages/ReservePage';
import { SpacesRatesPage } from './pages/SpacesRatesPage';
import type { Lang, PageId, ThemeMode } from './types/site';

function parseHashSection(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === 'experience' || raw === 'spaces' || raw === 'reserve' || raw === 'home') {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [themeMode, setThemeMode] = useState<ThemeMode>('system');
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  const t = TRANSLATIONS[lang];
  const isDark =
    themeMode === 'dark' || (themeMode === 'system' && systemPrefersDark);

  // Listen to system color scheme changes
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (ev: MediaQueryListEvent) => setSystemPrefersDark(ev.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Sync theme attribute on documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (themeMode === 'system') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', themeMode);
    }
  }, [themeMode]);

  // Sync HTML lang, dir, and document title
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.docTitle;
  }, [lang, t]);

  // Scroll to initial section if URL contains a section hash
  useEffect(() => {
    const initial = parseHashSection();
    if (initial !== 'home') {
      const el = document.getElementById(initial);
      el?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  // Support browser hash navigation cleanly on the single page
  useEffect(() => {
    const onHashChange = () => {
      const target = parseHashSection();
      if (target === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (target: PageId) => {
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
    if (target === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleTheme = (mode?: ThemeMode) => {
    if (mode) {
      setThemeMode(mode);
      return;
    }
    setThemeMode(isDark ? 'light' : 'dark');
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        t={t}
        lang={lang}
        isDark={isDark}
        onSelectLang={setLang}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        <HomePage t={t} lang={lang} onNavigate={handleNavigate} />
        <ExperiencePage t={t} />
        <SpacesRatesPage t={t} lang={lang} />
        <ReservePage t={t} />
      </main>

      <Footer t={t} />
      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
