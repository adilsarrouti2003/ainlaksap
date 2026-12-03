import { isValidMoroccanCityId } from './moroccanCities.ts';

export type ValidationLang = 'ar' | 'fr' | 'en' | 'es';

export type ReservationField =
  | 'name'
  | 'tel'
  | 'city'
  | 'transport'
  | 'date'
  | 'visitType'
  | 'adults'
  | 'kids'
  | 'babies'
  | 'special'
  | 'note'
  | 'guests';

export interface ReservationInput {
  name: string;
  tel: string;
  city: string;
  transport: string;
  date: string;
  visitType: string;
  adults: string | number;
  kids: string | number;
  babies: string | number;
  special: string | number;
  note: string;
  noteWasStarted?: boolean;
}

export interface SanitizedReservation {
  name: string;
  tel: string;
  city: string;
  transport: 'car' | 'need';
  date: string;
  visitType: 'fam' | 'cpl' | 'fr' | 'grp';
  adults: number;
  kids: number;
  babies: number;
  special: number;
  note: string;
  estimatedTotal: number;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<ReservationField, string>>;
  sanitized?: SanitizedReservation;
}

export interface ValidationMessages {
  nameEmpty: string;
  nameDigits: string;
  nameSymbols: string;
  nameTwoWords: string;
  nameInvalid: string;

  telEmpty: string;
  telPlus: string;
  telSpaces: string;
  telNonDigits: string;
  telShort: (len: number) => string;
  telLong: string;
  telPrefix: string;

  cityEmpty: string;
  cityDigits: string;
  citySymbols: string;
  cityShort: string;
  cityInvalid: string;

  transport: string;

  dateEmpty: string;
  datePast: string;
  dateInvalid: string;

  visitType: string;

  numDecimal: string;
  numNegative: string;
  numInvalidChars: string;
  numMaxAdultsKids: string;
  babiesMax: string;
  specialMax: string;
  guestsMin: string;

  noteChars: string;
  noteCode: string;
  noteMax: (len: number) => string;
  noteCleared: string;
}

export const VALIDATION_MESSAGES: Record<ValidationLang, ValidationMessages> = {
  ar: {
    nameEmpty: 'الاسم الكامل إجباري، لا يمكن تركه فارغاً.',
    nameDigits: 'يمنع إدخال الأرقام في خانة الاسم الكامل.',
    nameSymbols: 'يمنع إدخال الرموز أو الإيموجي أو علامات الترقيم في الاسم.',
    nameTwoWords: 'يجب إدخال اسمين على الأقل (الاسم الشخصي والعائلي).',
    nameInvalid: 'المرجو إدخال الاسم الكامل بحروف عربية أو فرنسية صحيحة فقط.',

    telEmpty: 'رقم الهاتف إجباري، لا يمكن تركه فارغاً.',
    telPlus: 'يمنع إدخال علامة + في رقم الهاتف، ابدأ مباشرة بـ 05 أو 06 أو 07.',
    telSpaces: 'يمنع وضع مسافات داخل رقم الهاتف.',
    telNonDigits: 'رقم الهاتف يقبل الأرقام من 0 إلى 9 فقط بدون حروف أو رموز.',
    telShort: (len) =>
      `رقم الهاتف ناقص: أدخلت ${len} أرقام والمطلوب 10 أرقام بالضبط.`,
    telLong: 'رقم الهاتف طويل جداً: يجب ألا يتجاوز 10 أرقام.',
    telPrefix: 'يجب أن يبدأ رقم الهاتف بـ 05 أو 06 أو 07.',

    cityEmpty: 'المرجو اختيار المدينة التي ستنطلقون منها.',
    cityDigits: 'يمنع إدخال الأرقام في اسم المدينة.',
    citySymbols: 'يمنع إدخال الرموز أو الإيموجي أو علامات الترقيم في اسم المدينة.',
    cityShort: 'اسم المدينة قصير جداً، يجب أن يتكون من حرفين على الأقل.',
    cityInvalid: 'المرجو اختيار مدينة مغربية صحيحة من القائمة.',

    transport: 'المرجو تحديد ما إذا كنتم تتوفرون على وسيلة نقل.',

    dateEmpty: 'تاريخ الزيارة إجباري.',
    datePast: 'لا يمكن اختيار تاريخ سابق لليوم الحالي.',
    dateInvalid: 'المرجو اختيار تاريخ زيارة صحيح ومتاح.',

    visitType: 'المرجو اختيار نوع الزيارة من القائمة.',

    numDecimal: 'يمنع إدخال الأعداد العشرية، أدخل عدداً صحيحاً فقط.',
    numNegative: 'يمنع إدخال الأعداد السالبة، الحد الأدنى هو 0.',
    numInvalidChars: 'يمنع إدخال الحروف أو الرموز أو المسافات، أدخل أرقاماً صحيحة فقط.',
    numMaxAdultsKids: 'العدد المدخل يتجاوز الحد الأقصى المسموح به (200).',
    babiesMax: 'الحد الأقصى للأطفال أقل من 5 سنوات هو 30 طفلاً.',
    specialMax: 'الحد الأقصى المسموح به في خانة الاحتياجات الخاصة هو 50 شخصاً.',
    guestsMin: 'أضف شخصاً واحداً على الأقل في خانة الكبار أو الأطفال أو الاحتياجات الخاصة.',

    noteChars: 'الملاحظات تقبل الحروف العربية والفرنسية والأرقام وعلامات الترقيم الأساسية فقط.',
    noteCode: 'يمنع إدخال الأكواد البرمجية أو HTML أو JavaScript أو الرموز الخطيرة.',
    noteMax: (len) => `تجاوزت الحد الأقصى للملاحظات (${len}/500 حرف).`,
    noteCleared: 'لا يمكن ترك الملاحظات فارغة بعد البدء في الكتابة، اكتب ملاحظة صالحة.',
  },
  fr: {
    nameEmpty: 'Le nom complet est obligatoire.',
    nameDigits: 'Les chiffres sont interdits dans le nom complet.',
    nameSymbols: 'Les symboles, emojis et signes de ponctuation sont interdits dans le nom.',
    nameTwoWords: 'Veuillez saisir au moins deux mots (prénom et nom).',
    nameInvalid: 'Le nom complet accepte uniquement les lettres arabes ou françaises.',

    telEmpty: 'Le numéro de téléphone est obligatoire.',
    telPlus: 'Le signe + est interdit ; commencez directement par 05, 06 ou 07.',
    telSpaces: 'Les espaces sont interdits dans le numéro de téléphone.',
    telNonDigits: 'Le numéro accepte uniquement les chiffres de 0 à 9.',
    telShort: (len) =>
      `Numéro incomplet : ${len} chiffres saisis sur 10 requis.`,
    telLong: 'Numéro trop long : 10 chiffres exactement sont requis.',
    telPrefix: 'Le numéro doit commencer par 05, 06 ou 07.',

    cityEmpty: 'Veuillez choisir votre ville de départ.',
    cityDigits: 'Les chiffres sont interdits dans le nom de la ville.',
    citySymbols: 'Les symboles, emojis et ponctuations sont interdits dans le nom de la ville.',
    cityShort: 'Le nom de la ville doit contenir au moins 2 lettres.',
    cityInvalid: 'Veuillez choisir une ville marocaine valide dans la liste.',

    transport: 'Veuillez indiquer si vous disposez d’un moyen de transport.',

    dateEmpty: 'La date de visite est obligatoire.',
    datePast: 'Impossible de choisir une date antérieure à aujourd’hui.',
    dateInvalid: 'Veuillez choisir une date de visite valide et disponible.',

    visitType: 'Veuillez choisir le type de visite.',

    numDecimal: 'Les nombres décimaux sont interdits ; saisissez un entier.',
    numNegative: 'Les nombres négatifs sont interdits (minimum 0).',
    numInvalidChars: 'Lettres, symboles et espaces interdits ; chiffres uniquement.',
    numMaxAdultsKids: 'La valeur dépasse le maximum autorisé (200).',
    babiesMax: 'Le maximum autorisé pour les moins de 5 ans est de 30.',
    specialMax: 'Le maximum autorisé pour ce champ est de 50.',
    guestsMin: 'Ajoutez au moins une personne.',

    noteChars: 'Les remarques acceptent uniquement lettres arabes/françaises, chiffres et ponctuation simple.',
    noteCode: 'Le code HTML, JavaScript et les symboles dangereux sont interdits.',
    noteMax: (len) => `Limite dépassée : ${len}/500 caractères maximum.`,
    noteCleared: 'Impossible d’envoyer des remarques vides après avoir commencé à écrire.',
  },
  en: {
    nameEmpty: 'Full name is required.',
    nameDigits: 'Numbers are not allowed in the full name.',
    nameSymbols: 'Symbols, emojis, and punctuation are not allowed in the name.',
    nameTwoWords: 'Please enter at least two words (first and last name).',
    nameInvalid: 'Full name may contain Arabic or French letters only.',

    telEmpty: 'Phone number is required.',
    telPlus: 'The + sign is not allowed; start directly with 05, 06, or 07.',
    telSpaces: 'Spaces are not allowed in the phone number.',
    telNonDigits: 'Phone number must contain digits 0–9 only.',
    telShort: (len) =>
      `Phone number too short: ${len} of 10 digits entered.`,
    telLong: 'Phone number too long: must be exactly 10 digits.',
    telPrefix: 'Phone number must start with 05, 06, or 07.',

    cityEmpty: 'Please choose your departure city.',
    cityDigits: 'Numbers are not allowed in the city name.',
    citySymbols: 'Symbols, emojis, and punctuation are not allowed in the city name.',
    cityShort: 'City name must be at least 2 letters long.',
    cityInvalid: 'Please choose a valid Moroccan city from the list.',

    transport: 'Please specify whether you have your own transport.',

    dateEmpty: 'Visit date is required.',
    datePast: 'Visit date cannot be in the past.',
    dateInvalid: 'Please select a valid and available visit date.',

    visitType: 'Please select a visit type.',

    numDecimal: 'Decimal values are not allowed; enter a whole number.',
    numNegative: 'Negative numbers are not allowed (minimum 0).',
    numInvalidChars: 'Letters, symbols, and spaces are not allowed; digits only.',
    numMaxAdultsKids: 'Value exceeds the maximum allowed (200).',
    babiesMax: 'Maximum allowed for children under 5 is 30.',
    specialMax: 'Maximum allowed for this field is 50.',
    guestsMin: 'Please add at least one guest.',

    noteChars: 'Notes may only contain Arabic/French letters, numbers, and basic punctuation.',
    noteCode: 'Code, HTML, JavaScript, and unsafe symbols are not allowed.',
    noteMax: (len) => `Character limit exceeded (${len}/500).`,
    noteCleared: 'Cannot submit empty notes after typing; please enter a valid note.',
  },
  es: {
    nameEmpty: 'El nombre completo es obligatorio.',
    nameDigits: 'No se permiten números en el nombre completo.',
    nameSymbols: 'No se permiten símbolos, emojis ni puntuación en el nombre.',
    nameTwoWords: 'Introduce al menos dos palabras (nombre y apellido).',
    nameInvalid: 'El nombre solo admite letras árabes o francesas.',

    telEmpty: 'El número de teléfono es obligatorio.',
    telPlus: 'No se permite el signo +; empieza directamente con 05, 06 o 07.',
    telSpaces: 'No se permiten espacios en el número de teléfono.',
    telNonDigits: 'El teléfono solo admite dígitos del 0 al 9.',
    telShort: (len) =>
      `Teléfono incompleto: faltan dígitos (${len} de 10).`,
    telLong: 'Teléfono demasiado largo: debe tener exactamente 10 dígitos.',
    telPrefix: 'El número debe empezar por 05, 06 o 07.',

    cityEmpty: 'Por favor, elige tu ciudad de salida.',
    cityDigits: 'No se permiten números en el nombre de la ciudad.',
    citySymbols: 'No se permiten símbolos, emojis ni puntuación en la ciudad.',
    cityShort: 'El nombre de la ciudad debe tener al menos 2 letras.',
    cityInvalid: 'Por favor, elige una ciudad marroquí válida de la lista.',

    transport: 'Por favor, indica si disponéis de transporte propio.',

    dateEmpty: 'La fecha de visita es obligatoria.',
    datePast: 'No puedes elegir una fecha anterior a hoy.',
    dateInvalid: 'Selecciona una fecha de visita válida y disponible.',

    visitType: 'Por favor, selecciona el tipo de visita.',

    numDecimal: 'No se permiten decimales; introduce un número entero.',
    numNegative: 'No se permiten números negativos (mínimo 0).',
    numInvalidChars: 'No se permiten letras, símbolos ni espacios; solo números.',
    numMaxAdultsKids: 'El valor supera el máximo permitido (200).',
    babiesMax: 'El máximo permitido para menores de 5 años es 30.',
    specialMax: 'El máximo permitido en este campo es 50.',
    guestsMin: 'Añade al menos una persona.',

    noteChars: 'Las observaciones solo admiten letras árabes/francesas, números y puntuación básica.',
    noteCode: 'No se permite código, HTML, JavaScript ni símbolos peligrosos.',
    noteMax: (len) => `Límite superado (${len}/500 caracteres).`,
    noteCleared: 'No se pueden enviar observaciones vacías tras empezar a escribir.',
  },
};

const LETTER_CLASS = 'A-Za-zÀÂÄÆÇÉÈÊËÎÏÔŒÙÛÜŸàâäæçéèêëîïôœùûüÿ\u0621-\u063A\u0641-\u064A';
const WORD_REGEX = new RegExp(`^[${LETTER_CLASS}]+$`);
const ANY_DIGIT_REGEX = /[0-9\u0660-\u0669\u06F0-\u06F9]/;
const SYMBOL_OR_PUNCT_REGEX =
  /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~،؛؟«»\p{Emoji_Presentation}\p{Extended_Pictographic}]/u;
const PHONE_DIGITS_ONLY_REGEX = /^[0-9]+$/;
const INT_REGEX = /^[0-9]+$/;
const DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

const NOTE_SAFE_REGEX = new RegExp(
  `^[${LETTER_CLASS}\u064B-\u06520-9\u0660-\u0669\\s.,،؛:!؟?\\-"'()\\n\\r]+$`
);

const CODE_INJECTION_REGEX =
  /(<[^>]*>|javascript:|data:text\/html|on\w+\s*=|<\/|eval\s*\(|alert\s*\(|document\.|window\.|script\b|[{}\[\]`\\$])/i;

export const AVAILABLE_WEEKDAYS: readonly number[] = [0, 1, 2, 3, 4, 5, 6];
export const BLOCKED_DATES: readonly string[] = [];
export const MAX_ADULTS = 200;
export const MAX_KIDS = 200;
export const MAX_BABIES = 30;
export const MAX_SPECIAL = 50;
export const MAX_NOTE_LENGTH = 500;
export const ADULT_PRICE_DH = 220;
export const KID_PRICE_DH = 100;

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function checkDateDetails(dateStr: string): 'ok' | 'past' | 'invalid' {
  const match = DATE_REGEX.exec(dateStr);
  if (!match) return 'invalid';
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return 'invalid';

  const parsed = new Date(Date.UTC(year, month - 1, day));
  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    return 'invalid';
  }

  const today = getTodayIsoDate();
  if (dateStr < today) return 'past';

  const maxYear = Number(today.slice(0, 4)) + 2;
  if (year > maxYear) return 'invalid';

  if (BLOCKED_DATES.includes(dateStr)) return 'invalid';

  const weekday = parsed.getUTCDay();
  return AVAILABLE_WEEKDAYS.includes(weekday) ? 'ok' : 'invalid';
}

function validateGuestCountField(
  rawInput: string | number,
  maxAllowed: number,
  maxErrorMsg: string,
  msg: ValidationMessages
): string | undefined {
  const raw = String(rawInput ?? '');
  // Empty string is permitted on individual optional-zero guest inputs; total >= 1 is checked separately
  if (raw === '') return undefined;

  if (raw.includes('.') || raw.includes(',')) {
    return msg.numDecimal;
  }
  if (raw.startsWith('-') || raw.includes('-')) {
    return msg.numNegative;
  }
  if (!INT_REGEX.test(raw)) {
    return msg.numInvalidChars;
  }

  const num = Number(raw);
  if (!Number.isSafeInteger(num) || num < 0) {
    return msg.numInvalidChars;
  }
  if (num > maxAllowed) {
    return maxErrorMsg;
  }
  return undefined;
}

export function validateFieldValue(
  field: ReservationField,
  input: ReservationInput,
  lang: ValidationLang = 'ar'
): string | undefined {
  const msg = VALIDATION_MESSAGES[lang] ?? VALIDATION_MESSAGES.ar;

  switch (field) {
    case 'name': {
      const raw = String(input.name ?? '');
      const trimmed = raw.trim();
      if (!trimmed) {
        return msg.nameEmpty;
      }
      if (ANY_DIGIT_REGEX.test(trimmed)) {
        return msg.nameDigits;
      }
      if (SYMBOL_OR_PUNCT_REGEX.test(trimmed)) {
        return msg.nameSymbols;
      }
      const words = trimmed.split(/\s+/);
      if (words.some((w) => !WORD_REGEX.test(w))) {
        return msg.nameInvalid;
      }
      if (words.length < 2) {
        return msg.nameTwoWords;
      }
      return undefined;
    }

    case 'tel': {
      const raw = String(input.tel ?? '');
      if (raw.length === 0) {
        return msg.telEmpty;
      }
      if (raw.includes('+')) {
        return msg.telPlus;
      }
      if (/\s/.test(raw)) {
        return msg.telSpaces;
      }
      if (!PHONE_DIGITS_ONLY_REGEX.test(raw)) {
        return msg.telNonDigits;
      }
      if (raw.length < 10) {
        return msg.telShort(raw.length);
      }
      if (raw.length > 10) {
        return msg.telLong;
      }
      if (
        !raw.startsWith('05') &&
        !raw.startsWith('06') &&
        !raw.startsWith('07')
      ) {
        return msg.telPrefix;
      }
      return undefined;
    }

    case 'city': {
      const trimmed = String(input.city ?? '').trim();
      if (!trimmed) {
        return msg.cityEmpty;
      }
      if (!isValidMoroccanCityId(trimmed)) {
        return msg.cityInvalid;
      }
      return undefined;
    }

    case 'transport': {
      if (input.transport !== 'car' && input.transport !== 'need') {
        return msg.transport;
      }
      return undefined;
    }

    case 'date': {
      const val = String(input.date ?? '').trim();
      if (!val) {
        return msg.dateEmpty;
      }
      const status = checkDateDetails(val);
      if (status === 'past') return msg.datePast;
      if (status === 'invalid') return msg.dateInvalid;
      return undefined;
    }

    case 'visitType': {
      if (
        input.visitType !== 'fam' &&
        input.visitType !== 'cpl' &&
        input.visitType !== 'fr' &&
        input.visitType !== 'grp'
      ) {
        return msg.visitType;
      }
      return undefined;
    }

    case 'adults':
      return validateGuestCountField(
        input.adults,
        MAX_ADULTS,
        msg.numMaxAdultsKids,
        msg
      );

    case 'kids':
      return validateGuestCountField(
        input.kids,
        MAX_KIDS,
        msg.numMaxAdultsKids,
        msg
      );

    case 'babies':
      return validateGuestCountField(
        input.babies,
        MAX_BABIES,
        msg.babiesMax,
        msg
      );

    case 'special':
      return validateGuestCountField(
        input.special,
        MAX_SPECIAL,
        msg.specialMax,
        msg
      );

    case 'note': {
      const raw = String(input.note ?? '');
      const trimmed = raw.trim();

      if (raw.length > MAX_NOTE_LENGTH) {
        return msg.noteMax(raw.length);
      }
      if (input.noteWasStarted && trimmed.length === 0) {
        return msg.noteCleared;
      }
      if (raw.length > 0 && trimmed.length === 0) {
        return msg.noteCleared;
      }
      if (trimmed.length > 0) {
        if (CODE_INJECTION_REGEX.test(raw)) {
          return msg.noteCode;
        }
        if (!NOTE_SAFE_REGEX.test(raw)) {
          return msg.noteChars;
        }
      }
      return undefined;
    }

    case 'guests': {
      const aStr = String(input.adults ?? '');
      const kStr = String(input.kids ?? '');
      const bStr = String(input.babies ?? '');
      const sStr = String(input.special ?? '');

      const parseEmptyAsZero = (s: string) =>
        s === '' ? 0 : INT_REGEX.test(s) ? Number(s) : null;

      const a = parseEmptyAsZero(aStr);
      const k = parseEmptyAsZero(kStr);
      const b = parseEmptyAsZero(bStr);
      const s = parseEmptyAsZero(sStr);

      if (a !== null && k !== null && b !== null && s !== null) {
        if (a + k + b + s < 1) {
          return msg.guestsMin;
        }
      }
      return undefined;
    }
  }
}

export function validateReservationPayload(
  input: ReservationInput,
  lang: ValidationLang = 'ar'
): ValidationResult {
  const fields: ReservationField[] = [
    'name',
    'tel',
    'city',
    'transport',
    'date',
    'visitType',
    'adults',
    'kids',
    'babies',
    'special',
    'note',
    'guests',
  ];

  const errors: Partial<Record<ReservationField, string>> = {};
  for (const field of fields) {
    const err = validateFieldValue(field, input, lang);
    if (err) {
      errors[field] = err;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const toInt = (v: string | number) => (String(v) === '' ? 0 : Number(v));
  const adults = toInt(input.adults);
  const kids = toInt(input.kids);
  const babies = toInt(input.babies);
  const special = toInt(input.special);

  return {
    valid: true,
    errors: {},
    sanitized: {
      name: String(input.name).trim().replace(/\s+/g, ' '),
      tel: String(input.tel).trim(),
      city: String(input.city).trim().replace(/\s+/g, ' '),
      transport: input.transport as 'car' | 'need',
      date: String(input.date).trim(),
      visitType: input.visitType as 'fam' | 'cpl' | 'fr' | 'grp',
      adults,
      kids,
      babies,
      special,
      note: String(input.note ?? '').trim(),
      estimatedTotal: adults * ADULT_PRICE_DH + kids * KID_PRICE_DH,
    },
  };
}
