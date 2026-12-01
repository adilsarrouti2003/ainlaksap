import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BrandWordmark } from '../components/BrandWordmark';
import type { SiteTranslation } from '../i18n/translations';
import type { Lang, PageId } from '../types/site';

interface HomePageProps {
  t: SiteTranslation;
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

const FEATURE_IMAGES = [
  '/image/breakfast-beldi.png',
  '/image/lunch-djaj.jpeg',
  encodeURI('/image/WhatsApp Image 2026-11-30 at 16.28.12 (2).jpeg'),
  encodeURI('/image/WhatsApp Image 2026-11-30 at 16.28.13 (1).jpeg'),
] as const;

export function HomePage({ t, lang, onNavigate }: HomePageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const features = [
    { image: FEATURE_IMAGES[0], title: t.c1t, desc: t.c1d },
    { image: FEATURE_IMAGES[1], title: t.c2t, desc: t.c2d },
    { image: FEATURE_IMAGES[2], title: t.c3t, desc: t.c3d },
    { image: FEATURE_IMAGES[3], title: t.c4t, desc: t.c4d },
  ];

  return (
    <div id="home" className="scroll-mt-16">
      {/* Signature Hero preserving exact visual identity */}
      <header className="hero-bg relative overflow-hidden px-4 pt-10 pb-14 text-center text-white sm:px-5 sm:pt-14 sm:pb-24">
        <div
          className="mx-auto mb-4 grid h-[118px] w-[118px] place-items-center overflow-hidden rounded-full bg-white p-0.5 sm:mb-5 sm:h-[152px] sm:w-[152px]"
          style={{
            border: '3px solid var(--gold)',
            boxShadow:
              '0 0 0 6px rgba(233, 162, 59, 0.16), 0 12px 34px rgba(0, 0, 0, 0.45)',
          }}
        >
          <img
            src="/images/logo.jpg"
            alt="rihlabymohamed"
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <span
          className="inline-block rounded-full px-4 py-1 text-[13px] font-bold shadow-[0_4px_14px_rgba(0,0,0,0.25)] sm:px-5 sm:text-[15px]"
          style={{ backgroundColor: 'var(--gold)', color: '#2b1d00' }}
        >
          {t.loc}
        </span>

        <h1 className="mt-3.5 mb-1.5" aria-label={t.title}>
          <BrandWordmark variant="hero" />
        </h1>

        <div
          aria-hidden="true"
          className="mx-auto mb-3 flex max-w-[240px] items-center justify-center gap-3 opacity-90 sm:max-w-[300px]"
        >
          <span
            className="h-[1px] flex-1"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(233, 162, 59, 0.9))',
            }}
          />
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0"
            style={{ color: 'var(--gold)' }}
          >
            <path
              d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
              fill="currentColor"
            />
          </svg>
          <span
            className="h-[1px] flex-1"
            style={{
              background:
                'linear-gradient(90deg, rgba(233, 162, 59, 0.9), transparent)',
            }}
          />
        </div>

        <p
          className="font-display mb-2 italic text-[#e4efd8] sm:mb-2.5"
          style={{ fontSize: 'clamp(18px, 3.4vw, 28px)' }}
        >
          {t.tag}
        </p>

        <p className="mx-auto mb-6 max-w-[620px] px-1 text-[15px] leading-relaxed text-[#e6eedd] sm:mb-7 sm:px-1.5 sm:text-[17px]">
          {t.desc}
        </p>

        <button
          type="button"
          onClick={() => onNavigate('reserve')}
          className="btn-gold min-h-[46px] px-7 py-3 text-base sm:px-8 sm:text-[17px]"
        >
          <span>{t.cta}</span>
          <ArrowIcon className="h-4 w-4" />
        </button>
      </header>

      <div className="stripe" aria-hidden="true" />

      {/* Day-trip-only alert banner */}
      <div
        className="px-4 py-3 text-center text-sm font-bold sm:py-3.5 sm:text-base"
        style={{
          backgroundColor: 'var(--notice-bg)',
          color: 'var(--notice-ink)',
          borderBlock: '2px solid var(--gold)',
        }}
      >
        {t.notice}
      </div>

      {/* What awaits you - 4 signature cards */}
      <section className="mx-auto max-w-[1100px] px-4 py-10 sm:px-5 sm:py-14">
        <h2 className="section-title">{t.h1}</h2>
        <div className="grid grid-cols-1 gap-3.5 min-[380px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {features.map((item) => (
            <article
              key={item.title}
              className="group card-surface flex flex-col overflow-hidden p-0 text-center"
            >
              <div
                className="aspect-[4/3] w-full overflow-hidden"
                style={{ backgroundColor: 'var(--tint)' }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="block h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
                <h3
                  className="font-display mb-1 text-[21px] font-bold sm:mb-1.5 sm:text-[25px]"
                  style={{ color: 'var(--head)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-[13px] leading-snug sm:text-[15px] sm:leading-normal"
                  style={{ color: 'var(--muted)' }}
                >
                  {item.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fast Key Facts Strip */}
      <section className="mx-auto max-w-[1100px] px-4 pb-10 sm:px-5 sm:pb-14">
        <div
          className="rounded-[22px] border px-4 py-5 sm:px-6 sm:py-7"
          style={{
            backgroundColor: 'var(--tint)',
            borderColor: 'var(--line)',
          }}
        >
          <h2
            className="font-display mb-4 text-center text-2xl font-bold sm:mb-5 sm:text-3xl"
            style={{ color: 'var(--head)' }}
          >
            {t.homeFactsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:gap-4 lg:grid-cols-4">
            {t.homeFacts.map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border px-3.5 py-3 text-center sm:px-4 sm:py-3.5"
                style={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--line)',
                }}
              >
                <div
                  className="text-[11px] font-bold tracking-wide uppercase sm:text-xs"
                  style={{ color: 'var(--gold-d)' }}
                >
                  {fact.label}
                </div>
                <div
                  className="mt-1 text-sm font-semibold sm:text-[15px]"
                  style={{ color: 'var(--ink)' }}
                >
                  {fact.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
