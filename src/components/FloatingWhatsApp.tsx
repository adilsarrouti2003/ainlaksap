import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER, type Lang } from '../types/site';
import { WhatsAppBadge } from './WhatsAppBadge';

interface FloatingWhatsAppProps {
  lang: Lang;
}

const FLOATING_LABELS: Record<Lang, { aria: string; label: string }> = {
  ar: {
    aria: 'تواصل معنا عبر واتساب',
    label: 'تواصل عبر واتساب',
  },
  fr: {
    aria: 'Contacter sur WhatsApp',
    label: 'WhatsApp',
  },
  en: {
    aria: 'Chat on WhatsApp',
    label: 'WhatsApp',
  },
  es: {
    aria: 'Escribir por WhatsApp',
    label: 'WhatsApp',
  },
};

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const copy = FLOATING_LABELS[lang];

  return (
    <div
      className="fixed end-4 z-40 sm:end-6"
      style={{ bottom: 'calc(18px + env(safe-area-inset-bottom, 0px))' }}
    >
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${copy.aria} (${WHATSAPP_DISPLAY})`}
        title={`${copy.aria} ${WHATSAPP_DISPLAY}`}
        className="group flex items-center gap-2.5 rounded-full border-2 bg-white p-1.5 shadow-[0_8px_26px_rgba(8,25,43,0.42)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 focus-visible:outline-3 focus-visible:outline-offset-2"
        style={{
          borderColor: 'var(--gold)',
        }}
      >
        <WhatsAppBadge size="lg" className="shadow-none" />
        <span
          className="hidden pe-3 text-sm font-bold whitespace-nowrap sm:inline-block"
          style={{ color: '#0f3a5c' }}
        >
          {copy.label}
        </span>
      </a>
    </div>
  );
}
