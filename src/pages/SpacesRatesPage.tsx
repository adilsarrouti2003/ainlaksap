import { ArrowLeft, ArrowRight, Check, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import { PageHeader } from '../components/PageHeader';
import type { SiteTranslation } from '../i18n/translations';
import {
  EXTRA_GALLERY_ITEMS,
  GALLERY_ITEMS,
  type Lang,
  type PageId,
} from '../types/site';

interface SpacesRatesPageProps {
  t: SiteTranslation;
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

interface LightboxPhoto {
  src: string;
  caption: string;
}

export function SpacesRatesPage({ t, lang, onNavigate }: SpacesRatesPageProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  const allPhotos: LightboxPhoto[] = [
    ...GALLERY_ITEMS.map((item) => ({
      src: encodeURI(item.src),
      caption: t[item.id],
    })),
    ...EXTRA_GALLERY_ITEMS.map((item) => ({
      src: encodeURI(item.src),
      caption: t.extraGallery[item.id],
    })),
  ];

  const activePhoto = activeIndex !== null ? allPhotos[activeIndex] ?? null : null;

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length
    );
  }, [allPhotos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
  }, [allPhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setActiveIndex(null);
      } else if (ev.key === 'ArrowLeft') {
        if (lang === 'ar') showNext();
        else showPrev();
      } else if (ev.key === 'ArrowRight') {
        if (lang === 'ar') showPrev();
        else showNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, lang, showNext, showPrev]);

  const handleTouchStart = (ev: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = ev.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (ev: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = ev.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (delta > 0) {
      if (lang === 'ar') showNext();
      else showPrev();
    } else {
      if (lang === 'ar') showPrev();
      else showNext();
    }
  };

  return (
    <div>
      <PageHeader
        badge={t.spacesPageBadge}
        title={t.spacesPageTitle}
        subtitle={t.spacesPageSub}
      />

      {/* Photo Gallery Section */}
      <section className="mx-auto max-w-[1100px] px-4 pt-10 pb-8 sm:px-5 sm:pt-14 sm:pb-10">
        <h2 className="section-title">{t.h4}</h2>
        <p
          className="mx-auto -mt-3 mb-5 text-center text-xs sm:-mt-4 sm:mb-6 sm:text-sm"
          style={{ color: 'var(--muted)' }}
        >
          {t.galleryHint}
        </p>

        {/* Signature 4-tile asymmetric hero gallery */}
        <div className="gal-grid">
          {GALLERY_ITEMS.map((item, idx) => {
            const caption = t[item.id];
            return (
              <figure
                key={item.id}
                className={`group relative m-0 overflow-hidden rounded-[12px] sm:rounded-[10px] ${item.layoutClass}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-start"
                  aria-label={caption}
                >
                  <img
                    src={encodeURI(item.src)}
                    alt={caption}
                    className="block h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <figcaption
                    className="pointer-events-none absolute inset-x-0 bottom-0 px-3 pt-8 pb-2.5 text-xs leading-snug font-semibold text-white sm:px-4 sm:pt-9 sm:pb-3 sm:text-sm"
                    style={{
                      background: 'linear-gradient(transparent, rgba(8, 25, 43, 0.85))',
                    }}
                  >
                    {caption}
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        {/* Complete photo showcase from /image/ */}
        <div className="mt-8 sm:mt-10">
          <h3
            className="font-display mb-4 text-center text-2xl font-bold sm:mb-5 sm:text-3xl"
            style={{ color: 'var(--head)' }}
          >
            {t.morePhotosTitle}
          </h3>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 lg:grid-cols-4">
            {EXTRA_GALLERY_ITEMS.map((item, idx) => {
              const caption = t.extraGallery[item.id];
              const photoIndex = GALLERY_ITEMS.length + idx;
              return (
                <figure
                  key={item.id}
                  className="group relative m-0 aspect-[4/3] overflow-hidden rounded-[12px] border"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(photoIndex)}
                    className="block h-full w-full cursor-pointer border-0 bg-transparent p-0 text-start"
                    aria-label={caption}
                  >
                    <img
                      src={encodeURI(item.src)}
                      alt={caption}
                      loading="lazy"
                      className="block h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <figcaption
                      className="pointer-events-none absolute inset-x-0 bottom-0 px-2.5 pt-6 pb-2 text-[11px] leading-snug font-semibold text-white sm:px-3 sm:pt-8 sm:pb-2.5 sm:text-sm"
                      style={{
                        background:
                          'linear-gradient(transparent, rgba(8, 25, 43, 0.86))',
                      }}
                    >
                      {caption}
                    </figcaption>
                  </button>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Detailed descriptions of the 4 estate areas */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
          {t.spaceDetails.map((space) => (
            <article key={space.id} className="card-surface p-4 text-start sm:p-6">
              <span
                className="inline-block rounded-full px-3 py-0.5 text-xs font-bold"
                style={{
                  backgroundColor: 'var(--tint)',
                  color: 'var(--gold-d)',
                }}
              >
                {space.subtitle}
              </span>
              <h3
                className="font-display mt-2 text-2xl font-bold sm:mt-2.5"
                style={{ color: 'var(--head)' }}
              >
                {space.title}
              </h3>
              <p className="mt-1 text-sm sm:mt-1.5 sm:text-[15px]" style={{ color: 'var(--muted)' }}>
                {space.desc}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Transparent Pricing Cards */}
      <section className="mx-auto max-w-[1100px] px-4 py-8 sm:px-5 sm:py-10">
        <h2 className="section-title">{t.h2}</h2>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <div className="card-surface flex flex-col justify-center px-3 py-5 text-center sm:px-4 sm:py-7">
            <div className="text-xs leading-snug sm:text-[15px]" style={{ color: 'var(--muted)' }}>
              {t.p1}
            </div>
            <div
              className="font-display mt-2 text-[40px] leading-[1.1] font-bold sm:text-[54px]"
              style={{ color: 'var(--head)' }}
            >
              150{' '}
              <small
                className="text-sm font-semibold sm:text-lg"
                style={{ color: 'var(--gold-d)', fontFamily: "'Cairo', sans-serif" }}
              >
                {t.dh}
              </small>
            </div>
          </div>

          <div className="card-surface flex flex-col justify-center px-3 py-5 text-center sm:px-4 sm:py-7">
            <div className="text-xs leading-snug sm:text-[15px]" style={{ color: 'var(--muted)' }}>
              {t.p2}
            </div>
            <div
              className="font-display mt-2 text-[40px] leading-[1.1] font-bold sm:text-[54px]"
              style={{ color: 'var(--head)' }}
            >
              75{' '}
              <small
                className="text-sm font-semibold sm:text-lg"
                style={{ color: 'var(--gold-d)', fontFamily: "'Cairo', sans-serif" }}
              >
                {t.dh}
              </small>
            </div>
          </div>

          <div
            className="flex flex-col justify-center rounded-[22px] px-3 py-5 text-center sm:px-4 sm:py-7"
            style={{
              backgroundColor: 'var(--tint)',
              border: '2px solid var(--teal)',
            }}
          >
            <div className="text-xs leading-snug sm:text-[15px]" style={{ color: 'var(--muted)' }}>
              {t.p3}
            </div>
            <div
              className="font-display mt-2 text-[26px] leading-[1.3] font-bold sm:text-[34px]"
              style={{ color: 'var(--head)' }}
            >
              {t.free}
            </div>
          </div>

          <div
            className="flex flex-col justify-center rounded-[22px] px-3 py-5 text-center sm:px-4 sm:py-7"
            style={{
              backgroundColor: 'var(--tint)',
              border: '2px solid var(--teal)',
            }}
          >
            <div className="text-xs leading-snug sm:text-[15px]" style={{ color: 'var(--muted)' }}>
              {t.p4}
            </div>
            <div
              className="font-display mt-2 text-[26px] leading-[1.3] font-bold sm:text-[34px]"
              style={{ color: 'var(--head)' }}
            >
              {t.free}
            </div>
          </div>
        </div>
      </section>

      {/* What's Included + Transport Info */}
      <section className="mx-auto max-w-[1100px] px-4 pt-2 pb-12 sm:px-5 sm:pt-4 sm:pb-16">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
          {/* Inclusions */}
          <div className="card-surface p-4 sm:p-7">
            <h3
              className="font-display text-2xl font-bold sm:text-3xl"
              style={{ color: 'var(--head)' }}
            >
              {t.includedTitle}
            </h3>
            <ul className="mt-4 space-y-3">
              {t.includedItems.map((line) => (
                <li key={line} className="flex items-start gap-2.5 text-sm sm:text-[15px]">
                  <span
                    className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full"
                    style={{ backgroundColor: 'var(--tint)', color: 'var(--teal)' }}
                  >
                    <Check className="h-4 w-4" />
                  </span>
                  <span style={{ color: 'var(--ink)' }}>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Transport guidance */}
          <div className="card-surface p-4 sm:p-7">
            <h3
              className="font-display text-2xl font-bold sm:text-3xl"
              style={{ color: 'var(--head)' }}
            >
              {t.transportTitle}
            </h3>
            <div className="mt-4 space-y-3 sm:space-y-3.5">
              {t.transportCards.map((tc) => (
                <div
                  key={tc.title}
                  className="rounded-2xl border p-3.5 sm:p-4"
                  style={{
                    backgroundColor: 'var(--bg)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <div
                    className="text-xs font-bold"
                    style={{ color: 'var(--gold-d)' }}
                  >
                    {tc.badge}
                  </div>
                  <div
                    className="font-display mt-1 text-xl font-bold"
                    style={{ color: 'var(--head)' }}
                  >
                    {tc.title}
                  </div>
                  <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                    {tc.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 text-center sm:mt-10">
          <button
            type="button"
            onClick={() => onNavigate('reserve')}
            className="btn-gold min-h-[46px] px-8 py-3 text-base sm:px-9"
          >
            <span>{t.spacesCta}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Accessible Photo Lightbox Modal with Prev/Next & Touch Swipe */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-xs sm:p-4"
        >
          <div
            onClick={(ev) => ev.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-2xl border bg-[#08192b]"
            style={{ borderColor: 'var(--gold)' }}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label={t.closeModal}
              className="absolute top-3 end-3 z-10 grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-black/70 text-white transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={showPrev}
              aria-label={t.prevPage}
              className="absolute top-1/2 start-2.5 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/70 text-white transition hover:bg-black sm:start-3"
            >
              {lang === 'ar' ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label={t.nextPage}
              className="absolute top-1/2 end-2.5 z-10 grid h-11 w-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/70 text-white transition hover:bg-black sm:end-3"
            >
              {lang === 'ar' ? (
                <ChevronLeft className="h-5 w-5" />
              ) : (
                <ChevronRight className="h-5 w-5" />
              )}
            </button>

            <img
              src={activePhoto.src}
              alt={activePhoto.caption}
              className="max-h-[75dvh] w-full bg-black object-contain select-none"
            />
            <div className="flex items-center justify-between gap-3 px-4 py-3 text-xs font-semibold text-white sm:px-5 sm:py-3.5 sm:text-sm">
              <span>{activePhoto.caption}</span>
              <span className="shrink-0 text-xs text-[var(--gold)]">
                {activeIndex + 1} / {allPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
