import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import type { SiteTranslation } from '../i18n/translations';
import type { Lang, PageId, ThemeMode } from '../types/site';

interface NavbarProps {
  t: SiteTranslation;
  lang: Lang;
  page: PageId;
  isDark: boolean;
  onSelectLang: (lang: Lang) => void;
  onNavigate: (page: PageId) => void;
  onToggleTheme: (mode?: ThemeMode) => void;
}

const LANGUAGES: { code: Lang; label: string; short: string; compact: string }[] = [
  { code: 'ar', label: 'العربية', short: 'العربية', compact: 'AR' },
  { code: 'fr', label: 'Français', short: 'FR', compact: 'FR' },
  { code: 'en', label: 'English', short: 'EN', compact: 'EN' },
  { code: 'es', label: 'Español', short: 'ES', compact: 'ES' },
];

const PAGES: PageId[] = ['home', 'experience', 'spaces', 'reserve'];

export function Navbar({
  t,
  lang,
  page,
  isDark,
  onSelectLang,
  onNavigate,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (target: PageId) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/10"
      style={{ backgroundColor: 'var(--g1)' }}
    >
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-2 px-3 py-2 sm:px-5 sm:py-2.5">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex min-w-0 shrink-0 items-center gap-2 rounded-full py-1 pe-1 text-start transition hover:opacity-90"
        >
          <img
            src="/images/logo.jpg"
            alt="Rihla by Mohamed"
            className="h-8 w-8 shrink-0 rounded-full border-2 object-cover sm:h-9 sm:w-9"
            style={{ borderColor: 'var(--gold)' }}
          />
          <span className="font-display text-lg font-bold whitespace-nowrap text-white sm:text-2xl">
            {t.brandName}
          </span>
        </button>

        {/* Desktop 4-page navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1.5 lg:flex">
          {PAGES.map((pid) => {
            const active = page === pid;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => handleNav(pid)}
                aria-current={active ? 'page' : undefined}
                className="cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--gold)',
                        color: '#2b1d00',
                        border: '1.5px solid var(--gold)',
                      }
                    : {
                        backgroundColor: 'transparent',
                        color: '#e8f1f6',
                        border: '1.5px solid rgba(188, 211, 224, 0.45)',
                      }
                }
              >
                {t.nav[pid]}
              </button>
            );
          })}
        </nav>

        {/* Language switcher (4 languages) + Theme toggle + Mobile menu button */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center gap-0.5 rounded-full border border-[#bcd3e0]/35 bg-black/15 p-0.5 sm:gap-1"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onSelectLang(item.code)}
                  aria-pressed={active}
                  title={item.label}
                  className="cursor-pointer rounded-full px-2 py-1 text-[11px] font-bold whitespace-nowrap transition sm:px-3 sm:text-[13px]"
                  style={
                    active
                      ? { backgroundColor: 'var(--gold)', color: '#2b1d00' }
                      : { backgroundColor: 'transparent', color: '#e8f1f6' }
                  }
                >
                  <span className="sm:hidden">{item.compact}</span>
                  <span className="hidden sm:inline">{item.short}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onToggleTheme()}
            aria-label={t.themeLabel}
            title={t.themeLabel}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#bcd3e0]/45 text-[#e8f1f6] transition hover:border-[var(--gold)] hover:text-[var(--gold)] sm:h-8 sm:w-8"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={t.menuToggle}
            className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full border border-[#bcd3e0]/45 text-[#e8f1f6] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible 4-page navigation with comfortable 44px touch targets */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/15 px-3 py-3 lg:hidden"
          style={{ backgroundColor: 'var(--g2)' }}
        >
          <div className="mx-auto grid max-w-[1140px] grid-cols-2 gap-2">
            {PAGES.map((pid) => {
              const active = page === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => handleNav(pid)}
                  aria-current={active ? 'page' : undefined}
                  className="min-h-[44px] cursor-pointer rounded-full px-3 py-2 text-center text-sm font-semibold whitespace-nowrap transition"
                  style={
                    active
                      ? {
                          backgroundColor: 'var(--gold)',
                          color: '#2b1d00',
                          border: '1.5px solid var(--gold)',
                        }
                      : {
                          backgroundColor: 'rgba(255,255,255,0.06)',
                          color: '#e8f1f6',
                          border: '1.5px solid rgba(188, 211, 224, 0.35)',
                        }
                  }
                >
                  {t.nav[pid]}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
