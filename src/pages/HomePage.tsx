import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { SiteTranslation } from '../i18n/translations';
import type { Lang, PageId } from '../types/site';

interface HomePageProps {
  t: SiteTranslation;
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

const FEATURE_ICONS = ['🫓', '🍲', '🌲', '👨‍👩‍👧'] as const;

export function HomePage({ t, lang, onNavigate }: HomePageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const features = [
    { icon: FEATURE_ICONS[0], title: t.c1t, desc: t.c1d },
    { icon: FEATURE_ICONS[1], title: t.c2t, desc: t.c2d },
    { icon: FEATURE_ICONS[2], title: t.c3t, desc: t.c3d },
    { icon: FEATURE_ICONS[3], title: t.c4t, desc: t.c4d },
  ];

  return (
    <div>
      {/* Signature Hero preserving exact visual identity */}
      <header className="hero-bg relative overflow-hidden px-4 pt-10 pb-14 text-center text-white sm:px-5 sm:pt-14 sm:pb-24">
        <div
          className="mx-auto mb-4 grid h-[116px] w-[116px] place-items-center overflow-hidden rounded-full bg-white shadow-[0_8px_30px_rgba(0,0,0,0.4)] sm:mb-5 sm:h-[150px] sm:w-[150px]"
          style={{ border: '3px solid var(--gold)' }}
        >
          <img
            src="/images/logo.jpg"
            alt="Rihla by Mohamed"
            className="h-full w-full object-cover"
          />
        </div>

        <span
          className="inline-block rounded-full px-4 py-1 text-[13px] font-bold sm:px-5 sm:text-[15px]"
          style={{ backgroundColor: 'var(--gold)', color: '#2b1d00' }}
        >
          {t.loc}
        </span>

        <h1
          className="font-display mt-3 mb-1 font-bold text-white"
          style={{
            fontSize: 'clamp(42px, 11vw, 96px)',
            textShadow: '0 4px 24px rgba(0,0,0,0.55)',
          }}
        >
          {t.title}
        </h1>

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
      <section className="mx-auto max-w-[1100px] px-4 py-10 sm:px-5 sm:py-16">
        <h2 className="section-title">{t.h1}</h2>
        <div className="grid grid-cols-1 gap-3.5 min-[380px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {features.map((item) => (
            <article key={item.title} className="card-surface p-4 text-center sm:px-5 sm:py-7">
              <div className="icon-badge mx-auto mb-2.5 h-14 w-14 text-2xl leading-none sm:mb-3.5 sm:h-[76px] sm:w-[76px] sm:text-[40px]">
                <span aria-hidden="true">{item.icon}</span>
              </div>
              <h3
                className="font-display mb-1 text-[21px] font-bold sm:mb-1.5 sm:text-[26px]"
                style={{ color: 'var(--head)' }}
              >
                {item.title}
              </h3>
              <p className="text-[13px] leading-snug sm:text-[15px] sm:leading-normal" style={{ color: 'var(--muted)' }}>
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Fast Key Facts Strip */}
      <section className="mx-auto max-w-[1100px] px-4 pb-10 sm:px-5 sm:pb-12">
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

      {/* Explore the other dedicated pages */}
      <section className="mx-auto max-w-[1100px] px-4 pt-2 pb-12 sm:px-5 sm:pt-4 sm:pb-16">
        <h2 className="section-title">{t.homeExploreTitle}</h2>
        <p
          className="mx-auto -mt-3 mb-7 max-w-[660px] text-center text-sm sm:-mt-4 sm:mb-9 sm:text-[15px]"
          style={{ color: 'var(--muted)' }}
        >
          {t.homeExploreSub}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3">
          {t.homeExploreCards.map((card) => (
            <article
              key={card.page}
              className="card-surface flex flex-col justify-between p-5 text-start sm:p-6"
            >
              <div>
                <span
                  className="inline-block rounded-full px-3.5 py-1 text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--tint)',
                    color: 'var(--head)',
                  }}
                >
                  {card.badge}
                </span>
                <h3
                  className="font-display mt-3 text-2xl font-bold sm:mt-3.5"
                  style={{ color: 'var(--head)' }}
                >
                  {card.title}
                </h3>
                <p
                  className="mt-1.5 text-sm leading-relaxed sm:mt-2 sm:text-[15px]"
                  style={{ color: 'var(--muted)' }}
                >
                  {card.desc}
                </p>
              </div>

              <div className="mt-5 pt-1 sm:mt-6 sm:pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(card.page)}
                  className="btn-gold min-h-[46px] w-full px-5 py-2.5 text-sm"
                >
                  <span>{card.action}</span>
                  <ArrowIcon className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
