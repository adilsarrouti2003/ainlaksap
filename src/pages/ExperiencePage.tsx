import { ArrowLeft, ArrowRight, CheckCircle2, Clock, UtensilsCrossed } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import type { SiteTranslation } from '../i18n/translations';
import type { Lang, PageId } from '../types/site';

interface ExperiencePageProps {
  t: SiteTranslation;
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export function ExperiencePage({ t, lang, onNavigate }: ExperiencePageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div>
      <PageHeader
        badge={t.expPageBadge}
        title={t.expPageTitle}
        subtitle={t.expPageSub}
      />

      {/* Full-Day Itinerary */}
      <section className="mx-auto max-w-[1100px] px-4 py-10 sm:px-5 sm:py-14">
        <h2 className="section-title">{t.itineraryTitle}</h2>
        <p
          className="mx-auto -mt-3 mb-7 max-w-[640px] text-center text-sm sm:-mt-4 sm:mb-9 sm:text-[15px]"
          style={{ color: 'var(--muted)' }}
        >
          {t.itinerarySub}
        </p>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {t.itinerary.map((step, index) => (
            <article
              key={step.title}
              className="card-surface flex flex-col justify-between p-4 text-start sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold sm:px-3.5"
                    style={{
                      backgroundColor: 'var(--tint)',
                      color: 'var(--head)',
                    }}
                  >
                    <Clock className="h-3.5 w-3.5" style={{ color: 'var(--teal)' }} />
                    {step.time}
                  </span>
                  <span
                    className="font-display text-2xl font-bold"
                    style={{ color: 'var(--gold-d)' }}
                  >
                    0{index + 1}
                  </span>
                </div>

                <h3
                  className="font-display mt-3 text-2xl font-bold sm:mt-3.5"
                  style={{ color: 'var(--head)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-1.5 text-sm leading-relaxed sm:mt-2 sm:text-[15px]"
                  style={{ color: 'var(--muted)' }}
                >
                  {step.desc}
                </p>
              </div>

              <div
                className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold"
                style={{
                  borderColor: 'var(--gold)',
                  color: 'var(--gold-d)',
                }}
              >
                <span>{step.highlight}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Beldi Table Breakdown */}
      <section className="mx-auto max-w-[1100px] px-4 py-4 pb-10 sm:px-5 sm:py-6 sm:pb-14">
        <h2 className="section-title">{t.menuTitle}</h2>

        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
          {/* Breakfast Card */}
          <div className="card-surface p-4 sm:p-7">
            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <div className="icon-badge h-12 w-12 shrink-0 text-xl sm:h-14 sm:w-14 sm:text-2xl">
                <span aria-hidden="true">🫓</span>
              </div>
              <h3
                className="font-display text-2xl font-bold sm:text-3xl"
                style={{ color: 'var(--head)' }}
              >
                {t.menuBreakfastTitle}
              </h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {t.menuBreakfastItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border p-3.5 sm:p-4"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div className="flex items-center gap-2 font-bold" style={{ color: 'var(--head)' }}>
                    <UtensilsCrossed className="h-4 w-4 shrink-0" style={{ color: 'var(--gold-d)' }} />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Lunch Card */}
          <div className="card-surface p-4 sm:p-7">
            <div className="mb-4 flex items-center gap-3 sm:mb-5">
              <div className="icon-badge h-12 w-12 shrink-0 text-xl sm:h-14 sm:w-14 sm:text-2xl">
                <span aria-hidden="true">🍲</span>
              </div>
              <h3
                className="font-display text-2xl font-bold sm:text-3xl"
                style={{ color: 'var(--head)' }}
              >
                {t.menuLunchTitle}
              </h3>
            </div>

            <div className="space-y-3 sm:space-y-4">
              {t.menuLunchItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border p-3.5 sm:p-4"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div className="flex items-center gap-2 font-bold" style={{ color: 'var(--head)' }}>
                    <UtensilsCrossed className="h-4 w-4 shrink-0" style={{ color: 'var(--gold-d)' }} />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Practical Visitor Guide */}
      <section className="mx-auto max-w-[1100px] px-4 pt-2 pb-12 sm:px-5 sm:pb-16">
        <h2 className="section-title">{t.guideTitle}</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          {t.guideItems.map((item) => (
            <article key={item.title} className="card-surface p-4 text-start sm:p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0"
                  style={{ color: 'var(--teal)' }}
                />
                <div>
                  <h3
                    className="font-display text-xl font-bold sm:text-2xl"
                    style={{ color: 'var(--head)' }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm sm:mt-1.5 sm:text-[15px]" style={{ color: 'var(--muted)' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Next Page Action */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
          <button
            type="button"
            onClick={() => onNavigate('spaces')}
            className="btn-gold min-h-[46px] px-8 py-3 text-base"
          >
            <span>{t.expCta}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
