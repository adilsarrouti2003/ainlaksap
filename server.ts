import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getMoroccanCityLabel } from './shared/moroccanCities.ts';
import {
  validateReservationPayload,
  type ReservationInput,
  type SanitizedReservation,
  type ValidationLang,
} from './shared/reservationValidation.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const WHATSAPP_NUMBER = '212774634802';

interface StoredReservation extends SanitizedReservation {
  id: string;
  lang: ValidationLang;
  createdAt: string;
}

const recentReservations: StoredReservation[] = [];
const MAX_STORED_RESERVATIONS = 500;

const WHATSAPP_COPY: Record<
  ValidationLang,
  {
    header: string;
    name: string;
    tel: string;
    city: string;
    transport: string;
    date: string;
    type: string;
    adults: string;
    kids: string;
    babies: string;
    special: string;
    total: string;
    note: string;
    dh: string;
    trv: { car: string; need: string };
    visitTypes: { fam: string; cpl: string; fr: string; grp: string };
    badRequest: string;
  }
> = {
  ar: {
    header: 'طلب زيارة – عين القصب',
    name: 'الاسم',
    tel: 'الهاتف',
    city: 'المدينة',
    transport: 'النقل',
    date: 'التاريخ',
    type: 'النوع',
    adults: 'كبار',
    kids: 'أطفال 6-12',
    babies: 'أقل من 5 سنوات',
    special: 'احتياجات خاصة',
    total: 'التكلفة التقديرية',
    note: 'ملاحظات',
    dh: 'درهم',
    trv: { car: 'عندنا سيارة', need: 'نحتاج نقل' },
    visitTypes: { fam: 'عائلة', cpl: 'أزواج', fr: 'أصحاب', grp: 'مجموعة' },
    badRequest: 'المرجو تصحيح الأخطاء الموجودة في الاستمارة قبل الإرسال.',
  },
  fr: {
    header: 'Demande de visite – Aïn El Kasab',
    name: 'Nom',
    tel: 'Téléphone',
    city: 'Ville de départ',
    transport: 'Transport',
    date: 'Date',
    type: 'Type',
    adults: 'Adultes',
    kids: 'Enfants 6-12 ans',
    babies: 'Moins de 5 ans',
    special: 'Besoins spécifiques',
    total: 'Total estimé',
    note: 'Remarques',
    dh: 'DH',
    trv: { car: 'Nous avons une voiture', need: 'Besoin de transport' },
    visitTypes: { fam: 'Famille', cpl: 'Couple', fr: 'Amis', grp: 'Groupe' },
    badRequest: 'Veuillez corriger les erreurs du formulaire avant l’envoi.',
  },
  en: {
    header: 'Visit Request – Aïn El Kasab',
    name: 'Name',
    tel: 'Phone',
    city: 'Departure City',
    transport: 'Transport',
    date: 'Date',
    type: 'Visit Type',
    adults: 'Adults',
    kids: 'Children 6-12',
    babies: 'Under 5 yrs',
    special: 'Special needs',
    total: 'Estimated Total',
    note: 'Notes',
    dh: 'DH',
    trv: { car: 'We have a car', need: 'Need transport' },
    visitTypes: { fam: 'Family', cpl: 'Couple', fr: 'Friends', grp: 'Group' },
    badRequest: 'Please fix the highlighted errors before submitting.',
  },
  es: {
    header: 'Solicitud de visita – Aïn El Kasab',
    name: 'Nombre',
    tel: 'Teléfono',
    city: 'Ciudad de salida',
    transport: 'Transporte',
    date: 'Fecha',
    type: 'Tipo',
    adults: 'Adultos',
    kids: 'Niños 6-12 años',
    babies: 'Menores de 5 años',
    special: 'Necesidades especiales',
    total: 'Total estimado',
    note: 'Observaciones',
    dh: 'DH',
    trv: { car: 'Tenemos coche', need: 'Necesitamos transporte' },
    visitTypes: { fam: 'Familia', cpl: 'Pareja', fr: 'Amigos', grp: 'Grupo' },
    badRequest: 'Corrige los errores del formulario antes de enviar.',
  },
};

function parseLang(raw: unknown): ValidationLang {
  if (raw === 'ar' || raw === 'fr' || raw === 'en' || raw === 'es') {
    return raw;
  }
  return 'ar';
}

function asString(val: unknown): string {
  if (typeof val === 'string') return val;
  if (typeof val === 'number' && Number.isFinite(val)) return String(val);
  return '';
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatWhatsAppMessage(
  data: SanitizedReservation,
  reservationId: string,
  lang: ValidationLang
): string {
  const c = WHATSAPP_COPY[lang];
  const lines = [
    `*${c.header}* (#${reservationId})`,
    '',
    `${c.name}: ${data.name}`,
    `${c.tel}: ${data.tel}`,
    `${c.city}: ${getMoroccanCityLabel(data.city, lang)}`,
    `${c.transport}: ${c.trv[data.transport]}`,
    `${c.date}: ${data.date}`,
    `${c.type}: ${c.visitTypes[data.visitType]}`,
    `${c.adults}: ${data.adults}`,
    `${c.kids}: ${data.kids}`,
    `${c.babies}: ${data.babies}`,
    `${c.special}: ${data.special}`,
    `${c.total}: ${data.estimatedTotal} ${c.dh}`,
  ];
  if (data.note) {
    lines.push(`${c.note}: ${data.note}`);
  }
  return lines.join('\n');
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));
  app.use(express.urlencoded({ extended: false, limit: '32kb' }));
  app.use('/image', express.static(path.resolve(__dirname, 'image')));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/reservations', (req, res) => {
    const body = req.body;
    const expectsHtml =
      typeof req.headers.accept === 'string' &&
      req.headers.accept.includes('text/html') &&
      !req.headers.accept.includes('application/json');

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        ok: false,
        message: WHATSAPP_COPY.ar.badRequest,
        errors: { name: WHATSAPP_COPY.ar.badRequest },
      });
    }

    const record = body as Record<string, unknown>;
    const lang = parseLang(record.lang);
    const input: ReservationInput = {
      name: asString(record.name),
      tel: asString(record.tel),
      city: asString(record.city),
      transport: asString(record.transport),
      date: asString(record.date),
      visitType: asString(record.visitType),
      adults: asString(record.adults),
      kids: asString(record.kids),
      babies: asString(record.babies),
      special: asString(record.special),
      note: asString(record.note),
      noteWasStarted: record.noteWasStarted === true || record.noteWasStarted === 'true',
    };

    const result = validateReservationPayload(input, lang);
    if (!result.valid || !result.sanitized) {
      if (expectsHtml) {
        const listItems = Object.values(result.errors)
          .filter(Boolean)
          .map((msg) => `<li>${escapeHtml(String(msg))}</li>`)
          .join('');
        return res
          .status(400)
          .type('html')
          .send(
            `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8"><title>${escapeHtml(WHATSAPP_COPY[lang].badRequest)}</title><body style="font-family:sans-serif;background:#08192b;color:#fff;padding:32px;max-width:640px;margin:auto"><h1>${escapeHtml(WHATSAPP_COPY[lang].badRequest)}</h1><ul>${listItems}</ul><p><a href="/#/reserve" style="color:#e9a23b">Back</a></p></body></html>`
          );
      }

      return res.status(400).json({
        ok: false,
        message: WHATSAPP_COPY[lang].badRequest,
        errors: result.errors,
      });
    }

    const reservationId = `AEK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const stored: StoredReservation = {
      id: reservationId,
      lang,
      createdAt: new Date().toISOString(),
      ...result.sanitized,
    };

    recentReservations.push(stored);
    if (recentReservations.length > MAX_STORED_RESERVATIONS) {
      recentReservations.shift();
    }

    const whatsappMessage = formatWhatsAppMessage(result.sanitized, reservationId, lang);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    if (expectsHtml) {
      return res
        .status(200)
        .type('html')
        .send(
          `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8"><title>${escapeHtml(WHATSAPP_COPY[lang].header)}</title><body style="font-family:sans-serif;background:#08192b;color:#fff;padding:32px;max-width:640px;margin:auto"><h1>${escapeHtml(reservationId)}</h1><pre style="white-space:pre-wrap;background:#0c2b46;padding:16px;border-radius:12px">${escapeHtml(whatsappMessage)}</pre><p><a href="${escapeHtml(whatsappUrl)}" style="color:#e9a23b;font-weight:bold">WhatsApp</a></p></body></html>`
        );
    }

    return res.status(200).json({
      ok: true,
      reservationId,
      reservation: result.sanitized,
      whatsappMessage,
      whatsappUrl,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Not found');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
