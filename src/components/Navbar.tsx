import { Moon, Sun } from 'lucide-react';
import type { SiteTranslation } from '../i18n/translations';
import type { Lang, PageId, ThemeMode } from '../types/site';
import { BrandWordmark } from './BrandWordmark';

interface NavbarProps {
  t: SiteTranslation;
  lang: Lang;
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

export function Navbar({
  t,
  lang,
  isDark,
  onSelectLang,
  onNavigate,
  onToggleTheme,
}: NavbarProps) {
  return (
    <header
      className="sticky top-0 z-30 border-b border-white/10"
      style={{ backgroundColor: 'var(--g1)' }}
    >
      <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-2 px-3 py-2 sm:px-5 sm:py-2.5">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex min-w-0 shrink-0 cursor-pointer items-center gap-2 rounded-full py-1 pe-1 text-start transition hover:opacity-90"
        >
          <img
            src="/images/logo.jpg"
            alt="rihlabymohamed"
            className="h-8 w-8 shrink-0 rounded-full border-2 object-cover sm:h-9 sm:w-9"
            style={{ borderColor: 'var(--gold)' }}
          />
          <BrandWordmark variant="nav" />
        </button>

        {/* Language switcher (4 languages) + Theme toggle */}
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
        </div>
      </div>
    </header>
  );
}
