import { Check, CheckCircle2, Copy, ExternalLink } from 'lucide-react';
import { useMemo, useRef, useState, type FormEvent } from 'react';
import { MOROCCAN_CITIES } from '../../shared/moroccanCities';
import {
  ADULT_PRICE_DH,
  getTodayIsoDate,
  KID_PRICE_DH,
  MAX_NOTE_LENGTH,
  validateReservationPayload,
  type ReservationField,
  type ReservationInput,
} from '../../shared/reservationValidation';
import { buildWhatsAppUrl } from '../../shared/whatsappMessage';
import { WhatsAppBadge } from '../components/WhatsAppBadge';
import type { SiteTranslation } from '../i18n/translations';
import { WHATSAPP_DISPLAY, WHATSAPP_NUMBER } from '../types/site';

function createReservationRef(): string {
  const bytes = new Uint8Array(3);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 3; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
  return `AEK-${hex}`;
}

const FIELD_DOM_IDS: Record<ReservationField, string> = {
  name: 'res-name',
  tel: 'res-tel',
  city: 'res-city',
  transport: 'res-transport',
  date: 'res-date',
  visitType: 'res-type',
  adults: 'res-a',
  kids: 'res-k',
  babies: 'res-b',
  special: 'res-s',
  guests: 'res-a',
  note: 'res-note',
};

interface ReservePageProps {
  t: SiteTranslation;
}

interface ServerSuccessState {
  reservationId: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

const INPUT_BASE_CLASS =
  'min-h-[46px] w-full rounded-[14px] border-[1.5px] bg-white/10 px-3.5 py-2.5 text-base text-white transition-colors';

function fieldBorderClass(hasError: boolean): string {
  return hasError
    ? 'border-[#ff6b6b] ring-1 ring-[#ff6b6b]/70'
    : 'border-white/25';
}

export function ReservePage({ t }: ReservePageProps) {
  const [name, setName] = useState('');
  const [tel, setTel] = useState('');
  const [city, setCity] = useState('');
  const [transport, setTransport] = useState<'' | 'car' | 'need'>('');
  const [date, setDate] = useState('');
  const [visitType, setVisitType] = useState<'' | 'fam' | 'cpl' | 'fr' | 'grp'>('');
  const [adults, setAdults] = useState('');
  const [kids, setKids] = useState('');
  const [babies, setBabies] = useState('');
  const [special, setSpecial] = useState('');
  const [note, setNote] = useState('');
  const [noteWasStarted, setNoteWasStarted] = useState(false);

  const [touched, setTouched] = useState<Partial<Record<ReservationField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [serverErrors, setServerErrors] = useState<
    Partial<Record<ReservationField, string>>
  >({});
  const [serverBannerError, setServerBannerError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<ServerSuccessState | null>(null);
  const [copied, setCopied] = useState(false);
  const waAnchorRef = useRef<HTMLAnchorElement | null>(null);

  const todayStr = getTodayIsoDate();

  const sortedCities = useMemo(() => {
    return [...MOROCCAN_CITIES].sort((a, b) =>
      a[t.code].localeCompare(b[t.code], t.code)
    );
  }, [t.code]);

  const currentInput: ReservationInput = useMemo(
    () => ({
      name,
      tel,
      city,
      transport,
      date,
      visitType,
      adults,
      kids,
      babies,
      special,
      note,
      noteWasStarted,
    }),
    [
      name,
      tel,
      city,
      transport,
      date,
      visitType,
      adults,
      kids,
      babies,
      special,
      note,
      noteWasStarted,
    ]
  );

  // Real-time client validation synchronized with backend rules
  const validation = useMemo(
    () => validateReservationPayload(currentInput, t.code),
    [currentInput, t.code]
  );

  const markTyped = (field: ReservationField) => {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
    setServerErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setServerBannerError('');
    setSuccessData(null);
  };

  const getFieldError = (field: ReservationField): string | undefined => {
    if (serverErrors[field]) {
      return serverErrors[field];
    }
    if (touched[field] || submitAttempted) {
      return validation.errors[field];
    }
    return undefined;
  };

  const adultsCount = /^[0-9]+$/.test(adults) ? Number(adults) : 0;
  const kidsCount = /^[0-9]+$/.test(kids) ? Number(kids) : 0;
  const estimatedTotal = adultsCount * ADULT_PRICE_DH + kidsCount * KID_PRICE_DH;

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    setSubmitAttempted(true);
    setServerBannerError('');
    setSuccessData(null);

    const check = validateReservationPayload(currentInput, t.code);
    if (!check.valid || !check.sanitized) {
      setServerBannerError(t.fixErrors);
      const firstErrorField = (Object.keys(check.errors) as ReservationField[])[0];
      if (firstErrorField) {
        const el = document.getElementById(FIELD_DOM_IDS[firstErrorField]);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (
          el instanceof HTMLInputElement ||
          el instanceof HTMLSelectElement ||
          el instanceof HTMLTextAreaElement
        ) {
          el.focus({ preventScroll: true });
        }
      }
      return;
    }

    const clientRef = createReservationRef();
    const immediateWa = buildWhatsAppUrl(check.sanitized, clientRef, t.code);

    // Launch WhatsApp synchronously inside the user click gesture so mobile browsers never block it
    if (waAnchorRef.current) {
      waAnchorRef.current.href = immediateWa.whatsappUrl;
      waAnchorRef.current.click();
    }

    setSuccessData({
      reservationId: clientRef,
      whatsappMessage: immediateWa.whatsappMessage,
      whatsappUrl: immediateWa.whatsappUrl,
    });
    setCopied(false);

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...currentInput,
          reservationId: clientRef,
          lang: t.code,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Partial<Record<ReservationField, string>>;
        reservationId?: string;
        whatsappMessage?: string;
        whatsappUrl?: string;
      };

      if (!response.ok || !data.ok) {
        setServerErrors(data.errors ?? {});
        setServerBannerError(data.message || t.fixErrors);
        setSuccessData(null);
        return;
      }

      if (data.whatsappUrl && data.whatsappMessage) {
        setServerErrors({});
        setSuccessData({
          reservationId: data.reservationId || clientRef,
          whatsappMessage: data.whatsappMessage,
          whatsappUrl: data.whatsappUrl,
        });
      }
    } catch {
      // Keep the prepared WhatsApp message accessible even if background save could not reach the server
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!successData) return;
    try {
      await navigator.clipboard.writeText(successData.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const nameError = getFieldError('name');
  const telError = getFieldError('tel');
  const cityError = getFieldError('city');
  const transportError = getFieldError('transport');
  const dateError = getFieldError('date');
  const visitTypeError = getFieldError('visitType');
  const adultsError = getFieldError('adults');
  const kidsError = getFieldError('kids');
  const babiesError = getFieldError('babies');
  const specialError = getFieldError('special');
  const noteError = getFieldError('note');

  const anyGuestFieldTyped = Boolean(
    touched.adults || touched.kids || touched.babies || touched.special || submitAttempted
  );
  const hasIndividualGuestSyntaxError = Boolean(
    adultsError || kidsError || babiesError || specialError
  );
  const guestsError =
    serverErrors.guests ||
    (anyGuestFieldTyped && !hasIndividualGuestSyntaxError
      ? validation.errors.guests
      : undefined);

  return (
    <div id="reserve" className="scroll-mt-16">
      <div className="stripe" aria-hidden="true" />

      {/* Main Booking Dark Gradient Section matching original .reg */}
      <section className="subhero-bg px-3.5 py-10 text-white sm:px-6 sm:py-16">
        <div className="mx-auto mb-8 max-w-[1100px] text-center sm:mb-10">
          <h2 className="section-title section-title-light">{t.h3}</h2>
          <p className="mx-auto -mt-3 max-w-[600px] text-sm text-[#e6eedd] sm:text-base">
            {t.sub}
          </p>
        </div>

        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Form Column */}
          <div className="lg:col-span-8">
            <form
              method="POST"
              action="/api/reservations"
              onSubmit={handleSubmit}
              noValidate
              className="grid grid-cols-1 gap-4 rounded-[24px] border border-white/20 bg-white/10 p-4 sm:grid-cols-2 sm:rounded-[28px] sm:p-7"
            >
              <input type="hidden" name="lang" value={t.code} />

              {/* 1. Full Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-name" className="text-[15px] font-bold">
                  {t.l_name}
                </label>
                <input
                  id="res-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    markTyped('name');
                  }}
                  aria-invalid={Boolean(nameError)}
                  aria-describedby={nameError ? 'err-name' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(nameError))}`}
                />
                {nameError && (
                  <p id="err-name" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {nameError}
                  </p>
                )}
              </div>

              {/* 2. WhatsApp Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-tel" className="text-[15px] font-bold">
                  {t.l_tel}
                </label>
                <input
                  id="res-tel"
                  name="tel"
                  type="tel"
                  inputMode="numeric"
                  dir="ltr"
                  maxLength={10}
                  required
                  value={tel}
                  onChange={(e) => {
                    const nextVal = e.target.value.slice(0, 10);
                    setTel(nextVal);
                    markTyped('tel');
                  }}
                  aria-invalid={Boolean(telError)}
                  aria-describedby={telError ? 'err-tel' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(telError))}`}
                />
                {telError && (
                  <p id="err-tel" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {telError}
                  </p>
                )}
              </div>

              {/* 3. Departure City */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="res-city" className="text-[15px] font-bold">
                  {t.l_city}
                </label>
                <select
                  id="res-city"
                  name="city"
                  required
                  value={city}
                  onChange={(e) => {
                    setCity(e.target.value);
                    markTyped('city');
                  }}
                  aria-invalid={Boolean(cityError)}
                  aria-describedby={cityError ? 'err-city' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(cityError))}`}
                >
                  <option value="" className="text-[#222]">
                    {t.choose}
                  </option>
                  {sortedCities.map((c) => (
                    <option key={c.id} value={c.id} className="text-[#222]">
                      {c[t.code]}
                    </option>
                  ))}
                </select>
                {cityError && (
                  <p id="err-city" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {cityError}
                  </p>
                )}
              </div>

              {/* 4. Transport */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <span className="text-[15px] font-bold">{t.l_tr}</span>
                <div
                  id="res-transport"
                  role="radiogroup"
                  aria-invalid={Boolean(transportError)}
                  className={`grid grid-cols-1 gap-3 rounded-[16px] sm:grid-cols-2 ${
                    transportError ? 'p-1 ring-1 ring-[#ff6b6b]/80' : ''
                  }`}
                >
                  <label className="relative m-0 cursor-pointer">
                    <input
                      type="radio"
                      name="transport"
                      value="car"
                      checked={transport === 'car'}
                      onChange={() => {
                        setTransport('car');
                        markTyped('transport');
                      }}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex min-h-[46px] items-center justify-center rounded-[14px] border-[1.5px] bg-white/10 px-3 py-2.5 text-center text-sm font-semibold text-white transition peer-checked:border-[var(--gold)] peer-checked:bg-[var(--gold)] peer-checked:text-[#2b1d00] sm:text-base ${
                        transportError ? 'border-[#ff6b6b]' : 'border-white/25'
                      }`}
                    >
                      {t.tr1}
                    </span>
                  </label>

                  <label className="relative m-0 cursor-pointer">
                    <input
                      type="radio"
                      name="transport"
                      value="need"
                      checked={transport === 'need'}
                      onChange={() => {
                        setTransport('need');
                        markTyped('transport');
                      }}
                      className="peer sr-only"
                    />
                    <span
                      className={`flex min-h-[46px] items-center justify-center rounded-[14px] border-[1.5px] bg-white/10 px-3 py-2.5 text-center text-sm font-semibold text-white transition peer-checked:border-[var(--gold)] peer-checked:bg-[var(--gold)] peer-checked:text-[#2b1d00] sm:text-base ${
                        transportError ? 'border-[#ff6b6b]' : 'border-white/25'
                      }`}
                    >
                      {t.tr2}
                    </span>
                  </label>
                </div>
                {transportError && (
                  <p role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {transportError}
                  </p>
                )}
              </div>

              {/* 5. Visit Date */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-date" className="text-[15px] font-bold">
                  {t.l_date}
                </label>
                <input
                  id="res-date"
                  name="date"
                  type="date"
                  min={todayStr}
                  required
                  value={date}
                  onChange={(e) => {
                    setDate(e.target.value);
                    markTyped('date');
                  }}
                  aria-invalid={Boolean(dateError)}
                  aria-describedby={dateError ? 'err-date' : undefined}
                  style={{ colorScheme: 'dark' }}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(dateError))}`}
                />
                {dateError && (
                  <p id="err-date" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {dateError}
                  </p>
                )}
              </div>

              {/* 6. Visit Type */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-type" className="text-[15px] font-bold">
                  {t.l_type}
                </label>
                <select
                  id="res-type"
                  name="visitType"
                  required
                  value={visitType}
                  onChange={(e) => {
                    setVisitType(
                      e.target.value as '' | 'fam' | 'cpl' | 'fr' | 'grp'
                    );
                    markTyped('visitType');
                  }}
                  aria-invalid={Boolean(visitTypeError)}
                  aria-describedby={visitTypeError ? 'err-type' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(visitTypeError))}`}
                >
                  <option value="" className="text-[#222]">
                    {t.choose}
                  </option>
                  <option value="fam" className="text-[#222]">
                    {t.t1}
                  </option>
                  <option value="cpl" className="text-[#222]">
                    {t.t2}
                  </option>
                  <option value="fr" className="text-[#222]">
                    {t.t3}
                  </option>
                  <option value="grp" className="text-[#222]">
                    {t.t4}
                  </option>
                </select>
                {visitTypeError && (
                  <p id="err-type" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {visitTypeError}
                  </p>
                )}
              </div>

              {/* 7. Adults (+12) */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-a" className="text-[15px] font-bold">
                  {t.l_a}
                </label>
                <input
                  id="res-a"
                  name="adults"
                  type="text"
                  inputMode="numeric"
                  value={adults}
                  onChange={(e) => {
                    setAdults(e.target.value);
                    markTyped('adults');
                  }}
                  aria-invalid={Boolean(adultsError || guestsError)}
                  aria-describedby={adultsError ? 'err-adults' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(adultsError || guestsError))}`}
                />
                {adultsError && (
                  <p id="err-adults" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {adultsError}
                  </p>
                )}
              </div>

              {/* 7. Children (6-12) */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-k" className="text-[15px] font-bold">
                  {t.l_k}
                </label>
                <input
                  id="res-k"
                  name="kids"
                  type="text"
                  inputMode="numeric"
                  value={kids}
                  onChange={(e) => {
                    setKids(e.target.value);
                    markTyped('kids');
                  }}
                  aria-invalid={Boolean(kidsError || guestsError)}
                  aria-describedby={kidsError ? 'err-kids' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(kidsError || guestsError))}`}
                />
                {kidsError && (
                  <p id="err-kids" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {kidsError}
                  </p>
                )}
              </div>

              {/* 8. Children (-5) */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-b" className="text-[15px] font-bold">
                  {t.l_b}
                </label>
                <input
                  id="res-b"
                  name="babies"
                  type="text"
                  inputMode="numeric"
                  value={babies}
                  onChange={(e) => {
                    setBabies(e.target.value);
                    markTyped('babies');
                  }}
                  aria-invalid={Boolean(babiesError || guestsError)}
                  aria-describedby={babiesError ? 'err-babies' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(babiesError || guestsError))}`}
                />
                {babiesError && (
                  <p id="err-babies" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {babiesError}
                  </p>
                )}
              </div>

              {/* 9. Special Needs */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="res-s" className="text-[15px] font-bold">
                  {t.l_s}
                </label>
                <input
                  id="res-s"
                  name="special"
                  type="text"
                  inputMode="numeric"
                  value={special}
                  onChange={(e) => {
                    setSpecial(e.target.value);
                    markTyped('special');
                  }}
                  aria-invalid={Boolean(specialError || guestsError)}
                  aria-describedby={specialError ? 'err-special' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(specialError || guestsError))}`}
                />
                {specialError && (
                  <p id="err-special" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {specialError}
                  </p>
                )}
              </div>

              {guestsError && (
                <p role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b] sm:col-span-2">
                  {guestsError}
                </p>
              )}

              {/* 10. Notes */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="res-note" className="text-[15px] font-bold">
                    {t.l_note}
                  </label>
                  <span
                    className={`text-xs font-semibold ${
                      note.length > MAX_NOTE_LENGTH ? 'text-[#ff9b9b]' : 'text-white/60'
                    }`}
                  >
                    {note.length}/{MAX_NOTE_LENGTH}
                  </span>
                </div>
                <textarea
                  id="res-note"
                  name="note"
                  rows={3}
                  value={note}
                  onChange={(e) => {
                    const nextVal = e.target.value;
                    if (!noteWasStarted && nextVal.length > 0) {
                      setNoteWasStarted(true);
                    }
                    setNote(nextVal);
                    markTyped('note');
                  }}
                  aria-invalid={Boolean(noteError)}
                  aria-describedby={noteError ? 'err-note' : undefined}
                  className={`${INPUT_BASE_CLASS} ${fieldBorderClass(Boolean(noteError))}`}
                />
                <input
                  type="hidden"
                  name="noteWasStarted"
                  value={noteWasStarted ? 'true' : 'false'}
                />
                {noteError && (
                  <p id="err-note" role="alert" className="m-0 text-xs font-semibold text-[#ff9b9b]">
                    {noteError}
                  </p>
                )}
              </div>

              {/* Estimated total */}
              <div className="flex items-center justify-between rounded-[14px] bg-black/25 px-4 py-3 font-bold sm:col-span-2">
                <span>{t.est}</span>
                <span>
                  <b className="font-display text-3xl" style={{ color: 'var(--gold)' }}>
                    {estimatedTotal}
                  </b>{' '}
                  <span>{t.dh}</span>
                </span>
              </div>

              {serverBannerError && (
                <p role="alert" className="m-0 font-semibold text-[#ff9b9b] sm:col-span-2">
                  {serverBannerError}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-gold min-h-[48px] w-full py-3.5 text-base disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
              >
                <WhatsAppBadge size="sm" />
                <span>{isSubmitting ? t.submitting : t.send}</span>
              </button>

              <a
                ref={waAnchorRef}
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-hidden="true"
                tabIndex={-1}
                className="hidden"
              />

              {/* Verified Server Success & WhatsApp Ready Box */}
              {successData && (
                <div
                  role="status"
                  className="rounded-2xl border p-5 sm:col-span-2"
                  style={{
                    backgroundColor: 'rgba(7, 23, 42, 0.8)',
                    borderColor: 'var(--gold)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[#a7f3d0]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <span className="text-sm font-bold">{t.successBanner}</span>
                    </div>
                    {successData.reservationId && (
                      <span
                        className="rounded-full px-3 py-0.5 text-xs font-bold"
                        style={{ backgroundColor: 'var(--gold)', color: '#2b1d00' }}
                      >
                        {t.refCode} {successData.reservationId}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-bold text-[var(--gold)]">
                    {t.waReadyTitle}
                  </h3>
                  <p className="mt-1 text-sm text-[#e6eedd]">{t.waReadyDesc}</p>

                  <pre className="mt-3 max-h-48 overflow-auto rounded-xl bg-black/35 p-3 font-sans text-xs leading-relaxed whitespace-pre-wrap text-white/90">
                    {successData.whatsappMessage}
                  </pre>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href={successData.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-gold min-h-[46px] flex-1 px-5 py-2.5 text-sm no-underline sm:flex-initial sm:px-6"
                    >
                      <WhatsAppBadge size="xs" />
                      <span>{t.openWa}</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 sm:flex-initial"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[var(--gold)]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                      <span>{copied ? t.copied : t.copyMsg}</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right/Side Helpful Checklist & Direct Contact */}
          <aside className="flex flex-col gap-4 sm:gap-5 lg:col-span-4">
            <div className="rounded-[24px] border border-white/20 bg-white/10 p-5 sm:p-6">
              <h2 className="font-display text-2xl font-bold text-[var(--gold)]">
                {t.reserveChecklistTitle}
              </h2>
              <div className="mt-4 space-y-3.5 sm:space-y-4">
                {t.reserveChecklist.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <div className="text-xs font-bold text-[var(--gold)]">
                      0{idx + 1}
                    </div>
                    <h3 className="font-display mt-0.5 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#d3e4c7]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-white/20 bg-white/10 p-5 sm:p-6">
              <h2 className="font-display text-2xl font-bold text-white">
                {t.directContactTitle}
              </h2>
              <p className="mt-2 text-sm text-[#d3e4c7]">{t.directContactDesc}</p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                dir="ltr"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold mt-4 min-h-[46px] w-full px-5 py-2.5 text-sm no-underline"
              >
                <WhatsAppBadge size="xs" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
