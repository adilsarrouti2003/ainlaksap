import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import {
  validateReservationPayload,
  type ReservationInput,
  type SanitizedReservation,
  type ValidationLang,
} from './shared/reservationValidation.ts';
import { buildWhatsAppUrl } from './shared/whatsappMessage.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

interface StoredReservation extends SanitizedReservation {
  id: string;
  lang: ValidationLang;
  createdAt: string;
}

const recentReservations: StoredReservation[] = [];
const MAX_STORED_RESERVATIONS = 500;

const BAD_REQUEST_COPY: Record<ValidationLang, { header: string; badRequest: string }> = {
  ar: {
    header: 'طلب زيارة – rihlabymohamed',
    badRequest: 'المرجو تصحيح الأخطاء الموجودة في الاستمارة قبل الإرسال.',
  },
  fr: {
    header: 'Demande de visite – rihlabymohamed',
    badRequest: 'Veuillez corriger les erreurs du formulaire avant l’envoi.',
  },
  en: {
    header: 'Visit Request – rihlabymohamed',
    badRequest: 'Please fix the highlighted errors before submitting.',
  },
  es: {
    header: 'Solicitud de visita – rihlabymohamed',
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
        message: BAD_REQUEST_COPY.ar.badRequest,
        errors: { name: BAD_REQUEST_COPY.ar.badRequest },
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
            `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8"><title>${escapeHtml(BAD_REQUEST_COPY[lang].badRequest)}</title><body style="font-family:sans-serif;background:#08192b;color:#fff;padding:32px;max-width:640px;margin:auto"><h1>${escapeHtml(BAD_REQUEST_COPY[lang].badRequest)}</h1><ul>${listItems}</ul><p><a href="/#reserve" style="color:#e9a23b">Back</a></p></body></html>`
          );
      }

      return res.status(400).json({
        ok: false,
        message: BAD_REQUEST_COPY[lang].badRequest,
        errors: result.errors,
      });
    }

    const rawClientRef = asString(record.reservationId).trim().toUpperCase();
    const reservationId = /^AEK-[A-F0-9]{6}$/.test(rawClientRef)
      ? rawClientRef
      : `AEK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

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

    const { whatsappMessage, whatsappUrl } = buildWhatsAppUrl(
      result.sanitized,
      reservationId,
      lang
    );

    if (expectsHtml) {
      return res
        .status(200)
        .type('html')
        .send(
          `<!doctype html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><meta charset="utf-8"><title>${escapeHtml(BAD_REQUEST_COPY[lang].header)}</title><body style="font-family:sans-serif;background:#08192b;color:#fff;padding:32px;max-width:640px;margin:auto"><h1>${escapeHtml(reservationId)}</h1><pre style="white-space:pre-wrap;background:#0c2b46;padding:16px;border-radius:12px">${escapeHtml(whatsappMessage)}</pre><p><a href="${escapeHtml(whatsappUrl)}" style="color:#e9a23b;font-weight:bold">WhatsApp</a></p></body></html>`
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
