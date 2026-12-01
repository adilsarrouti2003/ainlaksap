import type { SiteTranslation } from '../i18n/translations';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, type PageId } from '../types/site';
import { WhatsAppBadge } from './WhatsAppBadge';

interface FooterProps {
  t: SiteTranslation;
  onNavigate: (page: PageId) => void;
}

const PAGES: PageId[] = ['home', 'experience', 'spaces', 'reserve'];

export function Footer({ t, onNavigate }: FooterProps) {
  return (
    <>
      <div
        className="flex flex-wrap items-center justify-center gap-2 px-5 py-4 text-center text-[#f1e8dc]"
        style={{ backgroundColor: 'var(--bark2)' }}
      >
        <span>{t.ask}</span>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          dir="ltr"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-bold underline-offset-4 hover:underline"
          style={{ color: 'var(--gold)' }}
        >
          <WhatsAppBadge size="xs" />
          <span>WhatsApp {WHATSAPP_DISPLAY}</span>
        </a>
      </div>

      <footer
        className="px-5 pt-7 pb-24 text-center text-[15px] text-[#bfae9c] sm:pb-8"
        style={{ backgroundColor: 'var(--bark)' }}
      >
        <div className="mx-auto max-w-[1100px]">
          <b className="font-display text-xl" style={{ color: 'var(--gold)' }}>
            عين القصب – Aïn El Kasab
          </b>
          <p className="mt-1.5">{t.foot}</p>

          <nav
            aria-label="Footer navigation"
            className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm"
          >
            {PAGES.map((pid) => (
              <button
                key={pid}
                type="button"
                onClick={() => onNavigate(pid)}
                className="cursor-pointer text-[#e8dfd3] underline-offset-4 transition hover:text-[var(--gold)] hover:underline"
              >
                {t.nav[pid]}
              </button>
            ))}
          </nav>

          <p className="mt-4 text-xs text-[#9e9183]">
            Rihla by Mohamed · Chez Miloud Saadia &amp; Tourisme
          </p>
        </div>
      </footer>
    </>
  );
}
