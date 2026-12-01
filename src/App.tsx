import { ArrowLeft, ArrowRight } from 'lucide-react';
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

const PAGE_ORDER: PageId[] = ['home', 'experience', 'spaces', 'reserve'];

function parseHashPage(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw === 'experience' || raw === 'spaces' || raw === 'reserve' || raw === 'home') {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [page, setPage] = useState<PageId>(() => parseHashPage());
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
    document.title = `${t.nav[page]} · ${t.docTitle}`;
  }, [lang, page, t]);

  // Sync hash routing
  useEffect(() => {
    const onHashChange = () => {
      setPage(parseHashPage());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (target: PageId) => {
    setPage(target);
    const nextHash = `#/${target}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleTheme = (mode?: ThemeMode) => {
    if (mode) {
      setThemeMode(mode);
      return;
    }
    setThemeMode(isDark ? 'light' : 'dark');
  };

  const currentIdx = PAGE_ORDER.indexOf(page);
  const prevPageId = currentIdx > 0 ? PAGE_ORDER[currentIdx - 1] : null;
  const nextPageId =
    currentIdx < PAGE_ORDER.length - 1 ? PAGE_ORDER[currentIdx + 1] : null;

  const PrevIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const NextIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        t={t}
        lang={lang}
        page={page}
        isDark={isDark}
        onSelectLang={setLang}
        onNavigate={handleNavigate}
        onToggleTheme={handleToggleTheme}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomePage t={t} lang={lang} onNavigate={handleNavigate} />
        )}
        {page === 'experience' && (
          <ExperiencePage t={t} lang={lang} onNavigate={handleNavigate} />
        )}
        {page === 'spaces' && (
          <SpacesRatesPage t={t} lang={lang} onNavigate={handleNavigate} />
        )}
        {page === 'reserve' && <ReservePage t={t} />}

        {/* Clean Page-to-Page Sequential Navigation Bar */}
        <div
          className="border-t px-4 py-5 sm:px-5 sm:py-6"
          style={{
            backgroundColor: 'var(--bg)',
            borderColor: 'var(--line)',
          }}
        >
          <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-3">
            {prevPageId ? (
              <button
                type="button"
                onClick={() => handleNavigate(prevPageId)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-bold transition hover:opacity-85 sm:gap-2 sm:px-5 sm:text-sm"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--line)',
                  color: 'var(--head)',
                }}
              >
                <PrevIcon className="h-4 w-4 shrink-0" />
                <span>
                  {t.prevPage}: {t.nav[prevPageId]}
                </span>
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}

            <div className="order-last flex w-full items-center justify-center gap-2 text-xs font-bold sm:order-none sm:w-auto sm:gap-1.5" style={{ color: 'var(--muted)' }}>
              {PAGE_ORDER.map((pid, idx) => (
                <button
                  key={pid}
                  type="button"
                  onClick={() => handleNavigate(pid)}
                  aria-label={t.nav[pid]}
                  className="h-2.5 cursor-pointer rounded-full transition-all"
                  style={{
                    width: pid === page ? '24px' : '10px',
                    backgroundColor: pid === page ? 'var(--gold)' : 'var(--line)',
                  }}
                  title={`${idx + 1}. ${t.nav[pid]}`}
                />
              ))}
            </div>

            {nextPageId ? (
              <button
                type="button"
                onClick={() => handleNavigate(nextPageId)}
                className="btn-gold ms-auto min-h-[44px] px-4 py-2 text-xs sm:ms-0 sm:px-5 sm:text-sm"
              >
                <span>
                  {t.nextPage}: {t.nav[nextPageId]}
                </span>
                <NextIcon className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              <div className="hidden sm:block" />
            )}
          </div>
        </div>
      </main>

      <Footer t={t} onNavigate={handleNavigate} />
      <FloatingWhatsApp lang={lang} />
    </div>
  );
}
