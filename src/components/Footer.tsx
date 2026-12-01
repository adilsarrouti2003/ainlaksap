import type { SiteTranslation } from '../i18n/translations';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../types/site';
import { BrandWordmark } from './BrandWordmark';
import { WhatsAppBadge } from './WhatsAppBadge';

interface FooterProps {
  t: SiteTranslation;
}

export function Footer({ t }: FooterProps) {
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
          <div className="mb-1">
            <BrandWordmark variant="footer" />
          </div>
          <p className="mt-1.5">{t.foot}</p>

          <p className="mt-4 text-xs text-[#9e9183]">
            Rihla by Mohamed · Chez Miloud Saadia &amp; Tourisme
          </p>
        </div>
      </footer>
    </>
  );
}
