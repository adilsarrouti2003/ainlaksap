import { getMoroccanCityLabel } from './moroccanCities.ts';
import {
  ADULT_PRICE_DH,
  KID_PRICE_DH,
  type SanitizedReservation,
  type ValidationLang,
} from './reservationValidation.ts';

export const WHATSAPP_NUMBER = '212774634802';

interface WhatsAppCopy {
  header: string;
  ref: string;
  visitorSection: string;
  name: string;
  tel: string;
  city: string;
  transport: string;
  visitSection: string;
  date: string;
  type: string;
  guestsSection: (totalCount: number) => string;
  adults: string;
  kids: string;
  babies: string;
  special: string;
  free: string;
  dh: string;
  total: string;
  noteSection: string;
  footerNote: string;
  trv: { car: string; need: string };
  visitTypes: { fam: string; cpl: string; fr: string; grp: string };
}

const WHATSAPP_COPY: Record<ValidationLang, WhatsAppCopy> = {
  ar: {
    header: 'طلب زيارة جديد – rihlabymohamed',
    ref: 'رقم الطلب',
    visitorSection: 'معلومات الزائر',
    name: 'الاسم الكامل',
    tel: 'رقم الهاتف',
    city: 'مدينة الانطلاق',
    transport: 'وسيلة النقل',
    visitSection: 'تفاصيل الزيارة',
    date: 'تاريخ الزيارة',
    type: 'نوع الزيارة',
    guestsSection: (n) => `عدد الزوار (الإجمالي: ${n})`,
    adults: 'كبار (+12 سنة)',
    kids: 'أطفال (6–12 سنة)',
    babies: 'أطفال (-5 سنوات)',
    special: 'احتياجات خاصة',
    free: 'مجاناً',
    dh: 'درهم',
    total: 'التكلفة التقديرية',
    noteSection: 'ملاحظات إضافية',
    footerNote: 'عين القصب، نواحي بنسليمان · نزهة يوم واحد فقط (بدون مبيت)',
    trv: { car: '✅ عندنا سيارة', need: '🚌 نحتاج نقل' },
    visitTypes: { fam: 'عائلة', cpl: 'أزواج', fr: 'أصحاب', grp: 'مجموعة' },
  },
  fr: {
    header: 'Nouvelle demande – rihlabymohamed',
    ref: 'Référence',
    visitorSection: 'Coordonnées du visiteur',
    name: 'Nom complet',
    tel: 'Téléphone',
    city: 'Ville de départ',
    transport: 'Transport',
    visitSection: 'Détails de la visite',
    date: 'Date',
    type: 'Type de visite',
    guestsSection: (n) => `Nombre de visiteurs (Total : ${n})`,
    adults: 'Adultes (+12 ans)',
    kids: 'Enfants (6–12 ans)',
    babies: 'Moins de 5 ans',
    special: 'Besoins spécifiques',
    free: 'Gratuit',
    dh: 'DH',
    total: 'Total estimé',
    noteSection: 'Remarques',
    footerNote: 'Aïn El Kasab, région de Benslimane · Sortie d’une journée (sans hébergement)',
    trv: { car: '✅ Nous avons une voiture', need: '🚌 Besoin de transport' },
    visitTypes: { fam: 'Famille', cpl: 'Couple', fr: 'Amis', grp: 'Groupe' },
  },
  en: {
    header: 'New Visit Request – rihlabymohamed',
    ref: 'Reference',
    visitorSection: 'Visitor Information',
    name: 'Full Name',
    tel: 'Phone',
    city: 'Departure City',
    transport: 'Transport',
    visitSection: 'Visit Details',
    date: 'Visit Date',
    type: 'Visit Type',
    guestsSection: (n) => `Guests (Total: ${n})`,
    adults: 'Adults (+12 yrs)',
    kids: 'Children (6–12 yrs)',
    babies: 'Under 5 yrs',
    special: 'Special needs',
    free: 'Free',
    dh: 'DH',
    total: 'Estimated Total',
    noteSection: 'Additional Notes',
    footerNote: 'Aïn El Kasab, Benslimane region · One-day excursion only (no overnight stay)',
    trv: { car: '✅ We have a car', need: '🚌 Need transport' },
    visitTypes: { fam: 'Family', cpl: 'Couple', fr: 'Friends', grp: 'Group' },
  },
  es: {
    header: 'Nueva solicitud – rihlabymohamed',
    ref: 'Referencia',
    visitorSection: 'Datos del visitante',
    name: 'Nombre completo',
    tel: 'Teléfono',
    city: 'Ciudad de salida',
    transport: 'Transporte',
    visitSection: 'Detalles de la visita',
    date: 'Fecha',
    type: 'Tipo de visita',
    guestsSection: (n) => `Visitantes (Total: ${n})`,
    adults: 'Adultos (+12 años)',
    kids: 'Niños (6–12 años)',
    babies: 'Menores de 5 años',
    special: 'Necesidades especiales',
    free: 'Gratis',
    dh: 'DH',
    total: 'Total estimado',
    noteSection: 'Observaciones',
    footerNote: 'Aïn El Kasab, región de Benslimane · Excursión de un día (sin alojamiento)',
    trv: { car: '✅ Tenemos coche', need: '🚌 Necesitamos transporte' },
    visitTypes: { fam: 'Familia', cpl: 'Pareja', fr: 'Amigos', grp: 'Grupo' },
  },
};

export function formatWhatsAppMessage(
  data: SanitizedReservation,
  reservationId: string,
  lang: ValidationLang
): string {
  const c = WHATSAPP_COPY[lang];
  const totalGuests = data.adults + data.kids + data.babies + data.special;
  const divider = '━━━━━━━━━━━━━━━━━━━━';

  const guestLines: string[] = [];
  if (data.adults > 0) {
    guestLines.push(
      `• ${c.adults}: ${data.adults} × ${ADULT_PRICE_DH} ${c.dh} = ${data.adults * ADULT_PRICE_DH} ${c.dh}`
    );
  }
  if (data.kids > 0) {
    guestLines.push(
      `• ${c.kids}: ${data.kids} × ${KID_PRICE_DH} ${c.dh} = ${data.kids * KID_PRICE_DH} ${c.dh}`
    );
  }
  if (data.babies > 0) {
    guestLines.push(`• ${c.babies}: ${data.babies} (${c.free})`);
  }
  if (data.special > 0) {
    guestLines.push(`• ${c.special}: ${data.special} (${c.free})`);
  }

  const lines = [
    `🌿 *${c.header}*`,
    ...(reservationId ? [`${c.ref}: ${reservationId}`] : []),
    divider,
    '',
    `👤 *${c.visitorSection}*`,
    `• ${c.name}: ${data.name}`,
    `• ${c.tel}: ${data.tel}`,
    `• ${c.city}: ${getMoroccanCityLabel(data.city, lang)}`,
    `• ${c.transport}: ${c.trv[data.transport]}`,
    '',
    `📅 *${c.visitSection}*`,
    `• ${c.date}: ${data.date}`,
    `• ${c.type}: ${c.visitTypes[data.visitType]}`,
    '',
    `👥 *${c.guestsSection(totalGuests)}*`,
    ...guestLines,
    '',
    `💰 *${c.total}:* ${data.estimatedTotal} ${c.dh}`,
  ];

  if (data.note) {
    lines.push('', `📝 *${c.noteSection}*`, data.note);
  }

  lines.push(divider, `📍 ${c.footerNote}`);
  return lines.join('\n');
}

export function buildWhatsAppUrl(
  data: SanitizedReservation,
  reservationId: string,
  lang: ValidationLang
): { whatsappMessage: string; whatsappUrl: string } {
  const whatsappMessage = formatWhatsAppMessage(data, reservationId, lang);
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    whatsappMessage
  )}`;
  return { whatsappMessage, whatsappUrl };
}
