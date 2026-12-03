import type { ExtraGalleryId, Lang, PageId } from '../types/site';

export interface TimelineStep {
  time: string;
  title: string;
  desc: string;
  highlight: string;
}

export interface InfoItem {
  title: string;
  desc: string;
}

export interface SpaceDetail {
  id: 'g1' | 'g2' | 'g3' | 'g4';
  title: string;
  subtitle: string;
  desc: string;
}

export interface SiteTranslation {
  code: Lang;
  nativeLabel: string;
  shortLabel: string;
  docTitle: string;
  brandName: string;
  nav: Record<PageId, string>;
  themeLabel: string;
  menuToggle: string;
  nextPage: string;
  prevPage: string;

  // Shared hero & notice
  loc: string;
  title: string;
  tag: string;
  desc: string;
  cta: string;
  notice: string;

  // Page 1: Home
  h1: string;
  c1t: string;
  c1d: string;
  c2t: string;
  c2d: string;
  c3t: string;
  c3d: string;
  c4t: string;
  c4d: string;
  homeFactsTitle: string;
  homeFacts: { label: string; value: string }[];
  homeExploreTitle: string;
  homeExploreSub: string;
  homeExploreCards: {
    page: PageId;
    badge: string;
    title: string;
    desc: string;
    action: string;
  }[];

  // Page 2: Experience & Program
  expPageBadge: string;
  expPageTitle: string;
  expPageSub: string;
  itineraryTitle: string;
  itinerarySub: string;
  itinerary: TimelineStep[];
  menuTitle: string;
  menuBreakfastTitle: string;
  menuBreakfastItems: InfoItem[];
  menuLunchTitle: string;
  menuLunchItems: InfoItem[];
  guideTitle: string;
  guideItems: InfoItem[];
  expCta: string;

  // Page 3: Place, Gallery & Rates
  spacesPageBadge: string;
  spacesPageTitle: string;
  spacesPageSub: string;
  h4: string;
  galleryHint: string;
  closeModal: string;
  g1: string;
  g2: string;
  g3: string;
  g4: string;
  morePhotosTitle: string;
  extraGallery: Record<ExtraGalleryId, string>;
  spaceDetails: SpaceDetail[];
  h2: string;
  p1: string;
  p2: string;
  p3: string;
  p4: string;
  free: string;
  dh: string;
  includedTitle: string;
  includedItems: string[];
  transportTitle: string;
  transportCards: { badge: string; title: string; desc: string }[];
  spacesCta: string;

  // Page 4: Reserve & Contact
  reservePageBadge: string;
  h3: string;
  sub: string;
  l_name: string;
  ph_name: string;
  l_tel: string;
  ph_tel: string;
  l_city: string;
  ph_city: string;
  l_tr: string;
  tr1: string;
  tr2: string;
  l_date: string;
  l_type: string;
  choose: string;
  t1: string;
  t2: string;
  t3: string;
  t4: string;
  l_a: string;
  l_k: string;
  l_b: string;
  l_s: string;
  l_note: string;
  ph_note: string;
  est: string;
  send: string;
  submitting: string;
  serverError: string;
  fixErrors: string;
  refCode: string;
  successBanner: string;
  e_req: string;
  e_ppl: string;
  waReadyTitle: string;
  waReadyDesc: string;
  openWa: string;
  copyMsg: string;
  copied: string;
  editForm: string;
  reserveChecklistTitle: string;
  reserveChecklist: InfoItem[];
  directContactTitle: string;
  directContactDesc: string;

  // Footer & WhatsApp message keys
  ask: string;
  foot: string;
  m_h: string;
  m_n: string;
  m_t: string;
  m_c: string;
  m_tr: string;
  m_d: string;
  m_ty: string;
  m_a: string;
  m_k: string;
  m_b: string;
  m_s: string;
  m_e: string;
  m_no: string;
  trv: {
    car: string;
    need: string;
  };
}

export const TRANSLATIONS: Record<Lang, SiteTranslation> = {
  ar: {
    code: 'ar',
    nativeLabel: 'العربية',
    shortLabel: 'AR',
    docTitle: 'rihlabymohamed – نزهة طبيعية في عين القصب، نواحي بنسليمان',
    brandName: 'rihlabymohamed',
    nav: {
      home: 'الرئيسية',
      experience: 'البرنامج والأكل',
      spaces: 'المكان والأثمنة',
      reserve: 'سجّل زيارتك',
    },
    themeLabel: 'تبديل المظهر',
    menuToggle: 'القائمة',
    nextPage: 'الصفحة التالية',
    prevPage: 'الصفحة السابقة',

    loc: '📍 عين القصب، نواحي بنسليمان، المغرب',
    title: 'rihlabymohamed',
    tag: 'هروب طبيعي أصيل في قلب الطبيعة',
    desc: 'اهرب من ضوضاء المدينة واستمتع بنهار كامل من الراحة والطبيعة الخلابة والأكل البلدي الأصيل.',
    cta: 'سجّل زيارتك',
    notice: '⚠️ تنبيه مهم: لا يتوفر المكان على مبيت أو كراء – هذه نزهة ليوم واحد فقط',

    h1: 'ماذا ينتظرك؟',
    c1t: 'فطور بلدي أصيل',
    c1d: 'مسمن، بغرير، زيت العود، أملو، عسل وأتاي منعنع',
    c2t: 'غذاء بلدي شهي',
    c2d: 'طاجين على الأصول، دجاج بلدي، سلطات مغربية وخضر طازجة',
    c3t: 'نزهة في الطبيعة',
    c3d: 'جولة بين الخضرة والهواء النقي والمناظر الخلابة',
    c4t: 'للجميع',
    c4d: 'مناسب للعائلات، الأزواج والأصحاب بأثمنة مناسبة',
    homeFactsTitle: 'خلاصة النزهة',
    homeFacts: [
      { label: 'نوع الرحلة', value: 'يوم واحد كامل (بدون مبيت)' },
      { label: 'الوجبات المشمولة', value: 'فطور بلدي + غذاء + أتاي' },
      { label: 'الموقع', value: 'منطقة عين القصب، نواحي بنسليمان' },
      { label: 'الثمن الأساسي', value: '220 درهم للكبار · 100 درهم للأطفال' },
    ],
    homeExploreTitle: 'اكتشف صفحات الرحلة',
    homeExploreSub: 'تصفح تفاصيل اليوم الكامل، صور الفضاءات والأثمنة، أو أرسل طلب زيارتك مباشرة.',
    homeExploreCards: [
      {
        page: 'experience',
        badge: '01 · البرنامج والأكل',
        title: 'تفاصيل اليوم والمائدة البلدية',
        desc: 'تعرف على برنامج النهار من الصباح إلى المساء ومكونات الفطور والغذاء البلدي ونصائح الزيارة.',
        action: 'اكتشف البرنامج',
      },
      {
        page: 'spaces',
        badge: '02 · المكان والأثمنة',
        title: 'صور الفضاءات والأثمنة الواضحة',
        desc: 'شاهد زوايا الفخار والحديقة والمسبح والخيام المغربية مع تفاصيل الأثمنة وما تشمله التذكرة.',
        action: 'شاهد المكان والأثمنة',
      },
      {
        page: 'reserve',
        badge: '03 · الحجز المباشر',
        title: 'سجّل زيارتك عبر واتساب',
        desc: 'احسب التكلفة التقديرية لمجموعتك تلقائياً وأرسل طلبك مباشرة عبر واتساب في أقل من دقيقة.',
        action: 'انتقل لاستمارة الحجز',
      },
    ],

    expPageBadge: 'برنامج يوم واحد في بنسليمان',
    expPageTitle: 'البرنامج اليومي والأكل البلدي',
    expPageSub: 'نهار متكامل من الهدوء والضيافة المغربية الأصيلة بين أحضان الطبيعة.',
    itineraryTitle: 'مسار يومك مع rihlabymohamed',
    itinerarySub: 'استمتع بوتيرة مريحة وهادئة بعيداً عن التوتر والازدحام',
    itinerary: [
      {
        time: 'الصباح · الاستقبال',
        title: 'فطور بلدي على الهواء الطلق',
        desc: 'بداية نهارك بالمسمن الساخن والبغرير، مرفوقاً بزيت الزيتون الطبيعي، أملو، العسل وكأس أتاي منعنع وسط نسيم عين القصب بنواحي بنسليمان.',
        highlight: 'فطور متكامل',
      },
      {
        time: 'قبل الزوال · الاستكشاف',
        title: 'نزهة في الغابة والحديقة',
        desc: 'جولة هادئة بين الأشجار والخضرة والهواء النقي، مع وقت للراحة حول فضاء المسبح والتقاط صور بجانب ركن الفخار التقليدي.',
        highlight: 'طبيعة وهواء نقي',
      },
      {
        time: 'الزوال · المائدة الرئيسية',
        title: 'غذاء بلدي أصيل',
        desc: 'طاجين مغربي مطبوخ على الأصول بالدجاج البلدي، مرفوقاً بسلطات مغربية متنوعة وخضر طازجة من خيرات المنطقة.',
        highlight: 'طاجين ودجاج بلدي',
      },
      {
        time: 'المساء · جلسة استرخاء',
        title: 'جلسة في الخيام المغربية',
        desc: 'استراحة مسائية في الخيام التقليدية والحديقة عند الغروب مع الشاي المغربي قبل العودة إلى مدينتك بطاقة متجددة.',
        highlight: 'أجواء الغروب',
      },
    ],
    menuTitle: 'تفاصيل المائدة البلدية',
    menuBreakfastTitle: 'الفطور البلدي الصباحي',
    menuBreakfastItems: [
      { title: 'مسمن وبغرير طازج', desc: 'محضر بالطريقة التقليدية ويُقدم ساخناً في بداية اليوم.' },
      { title: 'زيت العود وأملو وعسل', desc: 'مكونات بلدية طبيعية تمنح الفطور نكهة أصيلة وجودة عالية.' },
      { title: 'أتاي مغربي منعنع', desc: 'شاي أخضر بالنعناع الطازج لتحلية الجلسة الصباحية.' },
    ],
    menuLunchTitle: 'الغذاء البلدي الأصيل',
    menuLunchItems: [
      { title: 'طاجين على الأصول', desc: 'طاجين مغربي تقليدي بنكهة البيت والتوابل الطبيعية.' },
      { title: 'دجاج بلدي', desc: 'دجاج بلدي محضر بعناية على الطريقة المغربية الأصيلة.' },
      { title: 'سلطات وخضر طازجة', desc: 'تشكيلة من السلطات المغربية والخضر الموسمية الطازجة.' },
    ],
    guideTitle: 'معلومات عملية قبل الزيارة',
    guideItems: [
      {
        title: 'نزهة ليوم واحد فقط (بدون مبيت)',
        desc: 'المكان مخصص للاستمتاع بنهار كامل في الطبيعة ولا يتوفر على غرف للكراء أو المبيت الليلي.',
      },
      {
        title: 'قريب من الدار البيضاء والرباط',
        desc: 'تُقام النزهة في منطقة عين القصب بنواحي بنسليمان، مما يجعلها وجهة مثالية لقضاء يوم هادئ دون عناء السفر الطويل.',
      },
      {
        title: 'مناسب للعائلات والأصحاب',
        desc: 'فضاء واسع وآمن يرحب بالعائلات، الأزواج، مجموعات الأصدقاء والرحلات المنظمة.',
      },
      {
        title: 'ترحيب خاص بذوي الاحتياجات الخاصة',
        desc: 'الدخول مجاني لأصحاب الاحتياجات الخاصة والأطفال أقل من 5 سنوات لضمان مشاركة الجميع.',
      },
    ],
    expCta: 'اطلع على الصور والأثمنة',

    spacesPageBadge: 'جولة مصورة وتفاصيل الأثمنة',
    spacesPageTitle: 'المكان والأثمنة',
    spacesPageSub: 'تعرّف على فضاءات منطقة عين القصب المختلفة مع لائحة الأثمنة الواضحة للجميع.',
    h4: 'المكان',
    galleryHint: 'اضغط على أي صورة لتكبيرها',
    closeModal: 'إغلاق',
    g1: 'فخار تقليدي عند الغروب',
    g2: 'الحديقة عند الغروب',
    g3: 'فضاء المسبح',
    g4: 'الخيام المغربية',
    morePhotosTitle: 'المزيد من صور الفضاء',
    extraGallery: {
      e1: 'فخار وأواني تقليدية عند الغروب',
      e2: 'حانوت يتوفر على كل المنتجات',
      e3: 'المسبح والفضاء المظلل',
      e4: 'كراسي الاسترخاء بجانب المسبح',
      e5: 'الحديقة والأشجار الخضراء',
      e6: 'الصالون المغربي التقليدي',
      e7: 'جلسة مغربية مريحة',
      e8: 'فضاء المطبخ والطاولة',
    },
    spaceDetails: [
      {
        id: 'g1',
        title: 'ركن الفخار التقليدي',
        subtitle: 'لمسة تراثية أصيلة',
        desc: 'زوايا مزينة بالصناعة التقليدية الفخارية تعكس روح البادية المغربية وتمنح صوراً رائعة عند الغروب.',
      },
      {
        id: 'g2',
        title: 'الحديقة والمساحات الخضراء',
        subtitle: 'ظلال وأشجار طبيعية',
        desc: 'مساحات مفتوحة محاطة بالخضرة تتيح المشي الهادئ والاستمتاع بالهواء النقي طوال اليوم.',
      },
      {
        id: 'g3',
        title: 'فضاء المسبح',
        subtitle: 'انتعاش واسترخاء',
        desc: 'منطقة مخصصة للاسترخاء والانتعاش وسط أجواء الطبيعة الهادئة بعيداً عن صخب المدن.',
      },
      {
        id: 'g4',
        title: 'الخيام المغربية',
        subtitle: 'جلسات عائلية مريحة',
        desc: 'خيام تقليدية مجهزة لاستقبال العائلات والمجموعات في أجواء ضيافة مغربية دافئة.',
      },
    ],
    h2: 'الأثمنة',
    p1: 'أكبر من 12 سنة',
    p2: 'من 6 إلى 12 سنة',
    p3: 'أقل من 5 سنوات',
    p4: 'أصحاب الاحتياجات الخاصة',
    free: 'مجاناً',
    dh: 'درهم',
    includedTitle: 'ماذا يشمل ثمن الزيارة؟',
    includedItems: [
      'الدخول والاستمتاع بفضاءات الطبيعة والحديقة طوال اليوم',
      'وجبة الفطور البلدي الأصيل مع أتاي منعنع',
      'وجبة الغذاء (طاجين، دجاج بلدي، سلطات مغربية وخضر طازجة)',
      'جلسات في الخيام المغربية وأجواء هادئة مناسبة للجميع',
    ],
    transportTitle: 'خيارات الوصول والنقل',
    transportCards: [
      {
        badge: '🚗 بسيارتك الخاصة',
        title: 'وصول مرن ومباشر',
        desc: 'يمكنكم القدوم مباشرة إلى بنسليمان بسيارتكم الخاصة، وسنرسل لكم نقطة الوصول الدقيقة عبر واتساب بعد تسجيل الطلب.',
      },
      {
        badge: '🚌 في حاجة للنقل',
        title: 'تنسيق النقل حسب المدينة',
        desc: 'إذا لم تتوفروا على وسيلة نقل، يكفي اختيار «نحتاج نقل» وتحديد مدينتكم في الاستمارة لنتواصل معكم حول الخيارات المتاحة.',
      },
    ],
    spacesCta: 'سجّل زيارتك الآن',

    reservePageBadge: 'حجز سريع ومباشر عبر واتساب',
    h3: 'سجّل زيارتك',
    sub: 'اكتب معلوماتك وسنتواصل معك عبر واتساب',
    l_name: 'الاسم الكامل *',
    ph_name: 'محمد العلوي',
    l_tel: 'رقم الهاتف (واتساب) *',
    ph_tel: '0612345678',
    l_city: 'المدينة التي ستنطلقون منها *',
    ph_city: 'الدار البيضاء',
    l_tr: 'هل تتوفرون على وسيلة نقل؟ *',
    tr1: '✅ نعم، عندنا سيارة',
    tr2: '🚌 لا، نحتاج نقل',
    l_date: 'تاريخ الزيارة *',
    l_type: 'نوع الزيارة *',
    choose: 'اختر',
    t1: 'عائلة',
    t2: 'أزواج',
    t3: 'أصحاب',
    t4: 'مجموعة',
    l_a: 'كبار (+12س)',
    l_k: 'أطفال (6-12س)',
    l_b: 'أطفال (-5س) مجاناً',
    l_s: 'احتياجات خاصة (مجاناً)',
    l_note: 'ملاحظات',
    ph_note: 'أي طلب أو ملاحظة إضافية...',
    est: 'التكلفة التقديرية',
    send: 'أرسل الطلب عبر واتساب',
    submitting: 'جارٍ التحقق من البيانات...',
    serverError: 'تعذر إرسال الطلب حالياً. المرجو المحاولة مرة أخرى.',
    fixErrors: 'المرجو تصحيح الحقول المحددة باللون الأحمر.',
    refCode: 'رقم المرجع:',
    successBanner: 'تم التحقق من بياناتك وحفظ الطلب بنجاح!',
    e_req: 'المرجو ملء الحقول الإلزامية.',
    e_ppl: 'أضف شخصاً واحداً على الأقل.',
    waReadyTitle: 'تم تأكيد الطلب ورسالة واتساب جاهزة',
    waReadyDesc: 'اضغط على الزر أدناه لفتح واتساب برسالتك المعبأة تلقائياً، أو انسخ النص.',
    openWa: 'افتح واتساب وأرسل الطلب',
    copyMsg: 'نسخ نص الطلب',
    copied: 'تم النسخ!',
    editForm: 'تعديل المعلومات',
    reserveChecklistTitle: 'قبل إرسال الطلب',
    reserveChecklist: [
      { title: 'نزهة يوم واحد فقط', desc: 'يرجى التأكد من أن الزيارة هي ليوم واحد فقط بدون مبيت.' },
      { title: 'حساب تقديري فوري', desc: 'يُحتسب المجموع تلقائياً: 220 درهم للكبار و100 درهم للأطفال من 6 إلى 12 سنة.' },
      { title: 'رد سريع عبر واتساب', desc: 'بمجرد إرسال الرسالة نتواصل معكم لتأكيد الموعد وتفاصيل الوصول.' },
    ],
    directContactTitle: 'تواصل مباشر',
    directContactDesc: 'هل لديك سؤال خاص بمجموعتك أو بتاريخ معين؟ راسلنا مباشرة على واتساب.',

    ask: 'للاستفسار:',
    foot: '📍 عين القصب، نواحي بنسليمان، المغرب | يوم كامل من الطبيعة والأصالة',
    m_h: 'طلب زيارة – rihlabymohamed',
    m_n: 'الاسم',
    m_t: 'الهاتف',
    m_c: 'المدينة',
    m_tr: 'النقل',
    m_d: 'التاريخ',
    m_ty: 'النوع',
    m_a: 'كبار',
    m_k: 'أطفال 6-12',
    m_b: 'أقل من 5 سنوات',
    m_s: 'احتياجات خاصة',
    m_e: 'التكلفة التقديرية',
    m_no: 'ملاحظات',
    trv: { car: 'عندنا سيارة', need: 'نحتاج نقل' },
  },

  fr: {
    code: 'fr',
    nativeLabel: 'Français',
    shortLabel: 'FR',
    docTitle: 'rihlabymohamed – Sortie nature à Aïn El Kasab, Benslimane',
    brandName: 'rihlabymohamed',
    nav: {
      home: 'Accueil',
      experience: 'Programme & Cuisine',
      spaces: 'Le lieu & Tarifs',
      reserve: 'Réserver',
    },
    themeLabel: 'Changer le thème',
    menuToggle: 'Menu',
    nextPage: 'Page suivante',
    prevPage: 'Page précédente',

    loc: '📍 Aïn El Kasab, région de Benslimane, Maroc',
    title: 'rihlabymohamed',
    tag: 'Une évasion nature authentique, au cœur de la forêt',
    desc: 'Fuyez le bruit de la ville et profitez d’une journée entière de détente, de nature et de cuisine du terroir.',
    cta: 'Réserver ma visite',
    notice: '⚠️ Important : pas d’hébergement ni de location sur place – il s’agit d’une sortie d’une seule journée',

    h1: 'Au programme',
    c1t: 'Petit-déjeuner du terroir',
    c1d: 'Msemen, baghrir, huile d’olive, amlou, miel et thé à la menthe',
    c2t: 'Déjeuner savoureux',
    c2d: 'Tajine traditionnel, poulet fermier, salades marocaines et légumes frais',
    c3t: 'Balade en pleine nature',
    c3d: 'Promenade entre verdure, air pur et paysages grandioses',
    c4t: 'Pour tous',
    c4d: 'Idéal pour les familles, les couples et les amis, à prix doux',
    homeFactsTitle: 'En un coup d’œil',
    homeFacts: [
      { label: 'Format', value: 'Journée complète uniquement (sans hébergement)' },
      { label: 'Repas inclus', value: 'Petit-déjeuner beldi + Déjeuner + Thé' },
      { label: 'Destination', value: 'Aïn El Kasab, région de Benslimane' },
      { label: 'Tarif d’entrée', value: '220 DH adulte · 100 DH enfant (6–12 ans)' },
    ],
    homeExploreTitle: 'Explorer les pages de la sortie',
    homeExploreSub: 'Consultez le déroulement détaillé de la journée, la galerie et les tarifs, ou envoyez votre demande.',
    homeExploreCards: [
      {
        page: 'experience',
        badge: '01 · Programme & Cuisine',
        title: 'Le déroulé complet et les repas',
        desc: 'Découvrez le rythme de la journée, la table du terroir marocaine et les infos pratiques avant votre venue.',
        action: 'Voir le programme',
      },
      {
        page: 'spaces',
        badge: '02 · Le lieu & Tarifs',
        title: 'Photos des espaces & grille tarifaire',
        desc: 'Explorez le jardin, la piscine, les tentes marocaines et les tarifs transparents tout compris.',
        action: 'Voir le lieu et tarifs',
      },
      {
        page: 'reserve',
        badge: '03 · Réservation',
        title: 'Enregistrer votre visite sur WhatsApp',
        desc: 'Estimez le montant exact pour votre famille ou groupe et envoyez votre demande en un clic.',
        action: 'Aller au formulaire',
      },
    ],

    expPageBadge: 'Sortie d’une journée à Benslimane',
    expPageTitle: 'L’expérience & la cuisine du terroir',
    expPageSub: 'Une journée entière rythmée par l’air pur de la forêt, la détente et l’hospitalité marocaine.',
    itineraryTitle: 'Le rythme de votre journée',
    itinerarySub: 'Prenez le temps de déconnecter dans une ambiance chaleureuse et familiale',
    itinerary: [
      {
        time: 'Matin · Accueil',
        title: 'Petit-déjeuner du terroir en plein air',
        desc: 'Commencez la journée autour de msemen et baghrir chauds, huile d’olive, amlou, miel pur et thé à la menthe fraîche.',
        highlight: 'Saveurs beldi',
      },
      {
        time: 'Matinée · Découverte',
        title: 'Balade nature & détente au jardin',
        desc: 'Promenade entre les arbres et la verdure, pause près de l’espace piscine et photos autour du coin poterie.',
        highlight: 'Air pur & calme',
      },
      {
        time: 'Midi · Grande table',
        title: 'Déjeuner traditionnel marocain',
        desc: 'Dégustez un tajine mijoté dans les règles de l’art avec poulet fermier, salades marocaines et légumes frais.',
        highlight: 'Tajine & poulet fermier',
      },
      {
        time: 'Après-midi · Convivialité',
        title: 'Pause sous les tentes marocaines',
        desc: 'Moment de repos convivial sous les tentes traditionnelles au crépuscule avec un verre de thé avant le retour.',
        highlight: 'Ambiance au coucher du soleil',
      },
    ],
    menuTitle: 'À la table de rihlabymohamed',
    menuBreakfastTitle: 'Le petit-déjeuner du terroir',
    menuBreakfastItems: [
      { title: 'Msemen & Baghrir maison', desc: 'Préparés le matin même et servis chauds pour bien démarrer.' },
      { title: 'Huile d’olive, amlou & miel', desc: 'Accompagnements authentiques sélectionnés pour leur goût du terroir.' },
      { title: 'Thé à la menthe fraîche', desc: 'Servi généreusement dans la pure tradition marocaine.' },
    ],
    menuLunchTitle: 'Le déjeuner traditionnel',
    menuLunchItems: [
      { title: 'Tajine traditionnel', desc: 'Mijoté lentement aux épices naturelles et saveurs authentiques.' },
      { title: 'Poulet fermier (Beldi)', desc: 'Cuisiné selon le savoir-faire traditionnel de la région.' },
      { title: 'Salades & légumes frais', desc: 'Assortiment de salades marocaines et produits de saison.' },
    ],
    guideTitle: 'Informations pratiques',
    guideItems: [
      {
        title: 'Sortie d’une journée uniquement',
        desc: 'Aucun hébergement ni location de chambres sur place : l’expérience est pensée pour une escapade de jour.',
      },
      {
        title: 'Proche de Casablanca & Rabat',
        desc: 'Situé dans la zone d’Aïn El Kasab (région de Benslimane), le site est facilement accessible pour une parenthèse nature.',
      },
      {
        title: 'Adapté aux familles et groupes',
        desc: 'Cadre paisible conçu pour accueillir familles, couples, amis et sorties organisées.',
      },
      {
        title: 'Accueil inclusif et gratuité',
        desc: 'Entrée gratuite pour les enfants de moins de 5 ans et les personnes à besoins spécifiques.',
      },
    ],
    expCta: 'Découvrir le lieu et les tarifs',

    spacesPageBadge: 'Galerie photo & tarifs transparents',
    spacesPageTitle: 'Le lieu & les tarifs',
    spacesPageSub: 'Visitez les différents recoins du domaine et consultez les tarifs pour chaque âge.',
    h4: 'Le lieu',
    galleryHint: 'Cliquez sur une photo pour l’agrandir',
    closeModal: 'Fermer',
    g1: 'Poterie traditionnelle au coucher du soleil',
    g2: 'Le jardin au crépuscule',
    g3: 'L’espace piscine',
    g4: 'Les tentes marocaines',
    morePhotosTitle: 'Plus de photos du lieu',
    extraGallery: {
      e1: 'Poterie et tajines traditionnels au coucher du soleil',
      e2: 'Épicerie sur place avec tous les produits',
      e3: 'La piscine et ses parasols',
      e4: 'Transats et détente au bord de l’eau',
      e5: 'Allées verdoyantes et arbres du jardin',
      e6: 'Salon marocain traditionnel',
      e7: 'Coin détente intérieur marocain',
      e8: 'Espace cuisine et table',
    },
    spaceDetails: [
      {
        id: 'g1',
        title: 'Coin poterie traditionnelle',
        subtitle: 'Charme artisanal',
        desc: 'Un espace décoré d’objets en terre cuite marocaine offrant une lumière chaleureuse en fin de journée.',
      },
      {
        id: 'g2',
        title: 'Le jardin & espaces verts',
        subtitle: 'Ombre et quiétude',
        desc: 'Des allées verdoyantes parfaites pour marcher au frais et profiter d’une atmosphère apaisante.',
      },
      {
        id: 'g3',
        title: 'L’espace piscine',
        subtitle: 'Détente en plein air',
        desc: 'Un coin agréable pour se rafraîchir et se reposer face aux espaces arborés du site.',
      },
      {
        id: 'g4',
        title: 'Les tentes marocaines',
        subtitle: 'Accueil convivial',
        desc: 'Des tentes traditionnelles spacieuses pour partager les repas et le thé à l’abri du soleil.',
      },
    ],
    h2: 'Tarifs',
    p1: 'Plus de 12 ans',
    p2: 'De 6 à 12 ans',
    p3: 'Moins de 5 ans',
    p4: 'Personnes à besoins spécifiques',
    free: 'Gratuit',
    dh: 'DH',
    includedTitle: 'Ce que comprend votre journée',
    includedItems: [
      'Accès complet au jardin, aux espaces verts et aux zones de détente',
      'Petit-déjeuner du terroir avec thé à la menthe',
      'Déjeuner complet (tajine, poulet fermier, salades marocaines et légumes frais)',
      'Installation sous les tentes marocaines tout au long de la journée',
    ],
    transportTitle: 'Accès & transport',
    transportCards: [
      {
        badge: '🚗 En voiture personnelle',
        title: 'Trajet libre jusqu’à Benslimane',
        desc: 'Venez directement avec votre véhicule ; la localisation exacte vous est partagée sur WhatsApp après confirmation.',
      },
      {
        badge: '🚌 Besoin de transport',
        title: 'Coordination selon votre ville',
        desc: 'Indiquez votre ville de départ et cochez « Besoin de transport » dans le formulaire pour étudier les solutions disponibles.',
      },
    ],
    spacesCta: 'Réserver ma visite',

    reservePageBadge: 'Inscription rapide via WhatsApp',
    h3: 'Réservez votre visite',
    sub: 'Remplissez vos informations, nous vous répondons sur WhatsApp',
    l_name: 'Nom complet *',
    ph_name: 'Mohamed Alaoui',
    l_tel: 'Téléphone (WhatsApp) *',
    ph_tel: '0612345678',
    l_city: 'Ville de départ *',
    ph_city: 'Casablanca',
    l_tr: 'Avez-vous un moyen de transport ? *',
    tr1: '✅ Oui, nous avons une voiture',
    tr2: '🚌 Non, besoin de transport',
    l_date: 'Date de la visite *',
    l_type: 'Type de visite *',
    choose: 'Choisir',
    t1: 'Famille',
    t2: 'Couple',
    t3: 'Amis',
    t4: 'Groupe',
    l_a: 'Adultes (+12 ans)',
    l_k: 'Enfants (6-12 ans)',
    l_b: 'Enfants (-5 ans) gratuit',
    l_s: 'Besoins spécifiques (gratuit)',
    l_note: 'Remarques',
    ph_note: 'Toute demande ou précision...',
    est: 'Estimation du total',
    send: 'Envoyer la demande sur WhatsApp',
    submitting: 'Vérification en cours...',
    serverError: 'Impossible d’envoyer la demande pour le moment. Veuillez réessayer.',
    fixErrors: 'Veuillez corriger les champs marqués en rouge.',
    refCode: 'Référence :',
    successBanner: 'Vos informations ont été validées avec succès !',
    e_req: 'Merci de remplir les champs obligatoires.',
    e_ppl: 'Ajoutez au moins une personne.',
    waReadyTitle: 'Demande validée – Votre message WhatsApp est prêt',
    waReadyDesc: 'Cliquez sur le bouton ci-dessous pour ouvrir WhatsApp avec votre récapitulatif pré-rempli.',
    openWa: 'Ouvrir WhatsApp et envoyer',
    copyMsg: 'Copier le message',
    copied: 'Copié !',
    editForm: 'Modifier les détails',
    reserveChecklistTitle: 'Bon à savoir avant d’envoyer',
    reserveChecklist: [
      { title: 'Sortie d’un seul jour', desc: 'La réservation concerne une journée complète sans nuitée sur place.' },
      { title: 'Calcul transparent', desc: '220 DH par adulte (+12 ans), 100 DH par enfant (6-12 ans), gratuit pour les -5 ans et besoins spécifiques.' },
      { title: 'Confirmation directe', desc: 'Notre équipe vous répond rapidement sur WhatsApp pour valider la date et l’itinéraire.' },
    ],
    directContactTitle: 'Contact direct',
    directContactDesc: 'Une question sur un groupe ou une date précise ? Écrivez-nous directement sur WhatsApp.',

    ask: 'Renseignements :',
    foot: '📍 Aïn El Kasab, région de Benslimane, Maroc | Une journée entière de nature et d’authenticité',
    m_h: 'Demande de visite – rihlabymohamed',
    m_n: 'Nom',
    m_t: 'Téléphone',
    m_c: 'Ville de départ',
    m_tr: 'Transport',
    m_d: 'Date',
    m_ty: 'Type',
    m_a: 'Adultes',
    m_k: 'Enfants 6-12 ans',
    m_b: 'Moins de 5 ans',
    m_s: 'Besoins spécifiques',
    m_e: 'Total estimé',
    m_no: 'Remarques',
    trv: { car: 'Nous avons une voiture', need: 'Besoin de transport' },
  },

  en: {
    code: 'en',
    nativeLabel: 'English',
    shortLabel: 'EN',
    docTitle: 'rihlabymohamed – Full-Day Nature Escape in Aïn El Kasab, Benslimane',
    brandName: 'rihlabymohamed',
    nav: {
      home: 'Home',
      experience: 'Program & Food',
      spaces: 'Place & Rates',
      reserve: 'Book Visit',
    },
    themeLabel: 'Toggle theme',
    menuToggle: 'Menu',
    nextPage: 'Next page',
    prevPage: 'Previous page',

    loc: '📍 Aïn El Kasab, Benslimane region, Morocco',
    title: 'rihlabymohamed',
    tag: 'An authentic nature escape in the heart of the forest',
    desc: 'Leave the city noise behind and enjoy a full day of rest, scenic forest greenery, and authentic Moroccan country cuisine.',
    cta: 'Register your visit',
    notice: '⚠️ Important: There is no overnight stay or lodging rental – this is a one-day excursion only',

    h1: 'What awaits you?',
    c1t: 'Authentic Beldi Breakfast',
    c1d: 'Msemen, baghrir, pure olive oil, amlou, natural honey & mint tea',
    c2t: 'Flavorful Country Lunch',
    c2d: 'Traditional tagine, free-range beldi chicken, Moroccan salads & fresh vegetables',
    c3t: 'Nature Walk',
    c3d: 'A peaceful walk surrounded by greenery, fresh air, and open views',
    c4t: 'For Everyone',
    c4d: 'Ideal for families, couples, and friends at accessible rates',
    homeFactsTitle: 'Day Trip Snapshot',
    homeFacts: [
      { label: 'Format', value: 'Single full-day excursion (No overnight stay)' },
      { label: 'Meals Included', value: 'Beldi Breakfast + Traditional Lunch + Mint Tea' },
      { label: 'Location', value: 'Aïn El Kasab, Benslimane region' },
      { label: 'Rates', value: '220 DH Adults · 100 DH Kids (6–12 yrs)' },
    ],
    homeExploreTitle: 'Explore Every Detail',
    homeExploreSub: 'Browse the full-day itinerary, explore the estate spaces and transparent pricing, or register your visit.',
    homeExploreCards: [
      {
        page: 'experience',
        badge: '01 · Program & Food',
        title: 'Full-Day Schedule & Country Menu',
        desc: 'See how your day unfolds from morning tea to afternoon rest, plus every dish served on our beldi table.',
        action: 'View the program',
      },
      {
        page: 'spaces',
        badge: '02 · Place & Rates',
        title: 'Photo Gallery & Clear Pricing',
        desc: 'Preview the sunset pottery corner, gardens, pool area, Moroccan tents, and full ticket inclusions.',
        action: 'View place & rates',
      },
      {
        page: 'reserve',
        badge: '03 · Direct Booking',
        title: 'Register Your Visit via WhatsApp',
        desc: 'Calculate your estimated group total automatically and send your booking request straight to WhatsApp.',
        action: 'Go to booking form',
      },
    ],

    expPageBadge: 'One-Day Forest Escape in Benslimane',
    expPageTitle: 'The Full-Day Experience & Beldi Menu',
    expPageSub: 'A slow-paced countryside day blending fresh forest air, traditional hospitality, and home-style Moroccan food.',
    itineraryTitle: 'How Your Day Unfolds',
    itinerarySub: 'Designed for unhurried relaxation away from urban stress',
    itinerary: [
      {
        time: 'Morning · Welcome',
        title: 'Outdoor Beldi Breakfast',
        desc: 'Start with warm msemen and baghrir served alongside olive oil, amlou, natural honey, and fragrant mint tea in the fresh morning breeze.',
        highlight: 'Freshly prepared',
      },
      {
        time: 'Late Morning · Nature',
        title: 'Forest Walk & Garden Time',
        desc: 'Stroll through lush greenery and fresh air, unwind beside the pool space, and capture memories around the traditional pottery corner.',
        highlight: 'Open greenery',
      },
      {
        time: 'Midday · Main Table',
        title: 'Traditional Moroccan Lunch',
        desc: 'Gather for an authentic slow-cooked tagine with free-range beldi chicken, colorful Moroccan salads, and crisp seasonal vegetables.',
        highlight: 'Tagine & Beldi chicken',
      },
      {
        time: 'Afternoon · Unwind',
        title: 'Tea Under the Moroccan Tents',
        desc: 'Relax under shaded traditional tents as twilight settles over the garden before heading home refreshed.',
        highlight: 'Sunset atmosphere',
      },
    ],
    menuTitle: 'On the Traditional Table',
    menuBreakfastTitle: 'Morning Beldi Breakfast',
    menuBreakfastItems: [
      { title: 'Warm Msemen & Baghrir', desc: 'Traditional Moroccan flatbread and honeycomb pancakes served fresh.' },
      { title: 'Olive Oil, Amlou & Honey', desc: 'Authentic countryside staples rich in natural flavor.' },
      { title: 'Fresh Moroccan Mint Tea', desc: 'Brewed with green tea and fresh garden mint.' },
    ],
    menuLunchTitle: 'Traditional Country Lunch',
    menuLunchItems: [
      { title: 'Authentic Tagine', desc: 'Slow-cooked the traditional Moroccan way for deep flavor.' },
      { title: 'Free-Range Beldi Chicken', desc: 'Prepared with classic countryside spices and care.' },
      { title: 'Moroccan Salads & Fresh Produce', desc: 'Crisp local vegetables and traditional Moroccan side salads.' },
    ],
    guideTitle: 'Practical Visitor Guide',
    guideItems: [
      {
        title: 'Day Trip Only — No Lodging',
        desc: 'Our rihlabymohamed excursions in Aïn El Kasab do not offer rooms, cabins, or overnight rentals. Visits cover one full daytime experience.',
      },
      {
        title: 'Easy Access from Casablanca & Rabat',
        desc: 'Hosted in the Aïn El Kasab area near Benslimane, making it an effortless countryside escape without a long drive.',
      },
      {
        title: 'Family, Couple & Group Friendly',
        desc: 'Welcoming layout with ample seating for families, couples, friends, and organized day outings.',
      },
      {
        title: 'Inclusive Free Admission',
        desc: 'Children under 5 years old and guests with special needs enter completely free of charge.',
      },
    ],
    expCta: 'See Place & Rates',

    spacesPageBadge: 'Estate Gallery & Transparent Rates',
    spacesPageTitle: 'The Place & Rates',
    spacesPageSub: 'Take a look at the spaces awaiting you and check our clear per-person pricing.',
    h4: 'The Place',
    galleryHint: 'Click any photo to view full size',
    closeModal: 'Close',
    g1: 'Traditional pottery at sunset',
    g2: 'The garden at twilight',
    g3: 'The pool area',
    g4: 'The Moroccan tents',
    morePhotosTitle: 'More Photos from the Estate',
    extraGallery: {
      e1: 'Handcrafted clay tagines and pottery at sunset',
      e2: 'On-site shop stocked with all essentials',
      e3: 'Swimming pool and shaded umbrellas',
      e4: 'Poolside loungers and relaxation',
      e5: 'Garden greenery and flowering shrubs',
      e6: 'Traditional Moroccan salon',
      e7: 'Cozy Moroccan indoor lounge',
      e8: 'Kitchen and dining space',
    },
    spaceDetails: [
      {
        id: 'g1',
        title: 'Traditional Pottery Corner',
        subtitle: 'Artisan Moroccan heritage',
        desc: 'Handcrafted clay pottery pieces arranged along sunlit walls, creating warm golden-hour views.',
      },
      {
        id: 'g2',
        title: 'The Twilight Garden',
        subtitle: 'Shaded pathways & trees',
        desc: 'Lush garden paths filled with trees and greenery where guests can stroll or sit quietly.',
      },
      {
        id: 'g3',
        title: 'The Pool Space',
        subtitle: 'Cool countryside pause',
        desc: 'A clean open-air pool area surrounded by greenery for relaxing breaks throughout the day.',
      },
      {
        id: 'g4',
        title: 'Moroccan Tents',
        subtitle: 'Comfortable group seating',
        desc: 'Traditional Moroccan tents offering shaded comfort for sharing meals and mint tea together.',
      },
    ],
    h2: 'Rates',
    p1: 'Over 12 years',
    p2: '6 to 12 years',
    p3: 'Under 5 years',
    p4: 'Special Needs',
    free: 'Free',
    dh: 'DH',
    includedTitle: 'What Is Included in Every Visit',
    includedItems: [
      'Full-day access to the estate gardens, nature surroundings, and relaxation zones',
      'Authentic Moroccan beldi breakfast with fresh mint tea',
      'Traditional lunch featuring tagine, beldi chicken, Moroccan salads, and fresh vegetables',
      'Seating inside the Moroccan tents for families, couples, and groups',
    ],
    transportTitle: 'Getting There & Transport',
    transportCards: [
      {
        badge: '🚗 Own Car',
        title: 'Direct Arrival to Benslimane',
        desc: 'Drive straight to the estate at your convenience; we share the exact GPS pin via WhatsApp once your visit is registered.',
      },
      {
        badge: '🚌 Need Transport',
        title: 'City-Based Coordination',
        desc: 'No car? Simply select “No, need transport” and list your departure city on the booking page so we can coordinate options with you.',
      },
    ],
    spacesCta: 'Register Your Visit',

    reservePageBadge: 'Fast WhatsApp Registration',
    h3: 'Register Your Visit',
    sub: 'Enter your details and we will confirm with you on WhatsApp',
    l_name: 'Full Name *',
    ph_name: 'Mohamed Alaoui',
    l_tel: 'Phone Number (WhatsApp) *',
    ph_tel: '0612345678',
    l_city: 'Departure City *',
    ph_city: 'Casablanca',
    l_tr: 'Do you have your own transport? *',
    tr1: '✅ Yes, we have a car',
    tr2: '🚌 No, we need transport',
    l_date: 'Visit Date *',
    l_type: 'Visit Type *',
    choose: 'Choose',
    t1: 'Family',
    t2: 'Couple',
    t3: 'Friends',
    t4: 'Group',
    l_a: 'Adults (+12 yrs)',
    l_k: 'Children (6-12 yrs)',
    l_b: 'Children (-5 yrs) free',
    l_s: 'Special needs (free)',
    l_note: 'Notes',
    ph_note: 'Any special request or question...',
    est: 'Estimated Total',
    send: 'Send Request via WhatsApp',
    submitting: 'Validating submission...',
    serverError: 'Could not send request right now. Please try again.',
    fixErrors: 'Please fix the fields highlighted in red.',
    refCode: 'Reference:',
    successBanner: 'Your booking details were validated successfully!',
    e_req: 'Please fill in all required fields.',
    e_ppl: 'Please add at least one guest.',
    waReadyTitle: 'Verified – Your WhatsApp Booking Message Is Ready',
    waReadyDesc: 'Tap below to open WhatsApp with your summary pre-filled, or copy the message text.',
    openWa: 'Open WhatsApp & Send',
    copyMsg: 'Copy Message',
    copied: 'Copied!',
    editForm: 'Edit Details',
    reserveChecklistTitle: 'Before You Send',
    reserveChecklist: [
      { title: 'One-Day Excursion Only', desc: 'Please note there is no overnight stay or lodging rental on site.' },
      { title: 'Instant Estimate', desc: '220 DH for ages 12+, 100 DH for ages 6–12, and free for under 5 or special needs.' },
      { title: 'Personal WhatsApp Reply', desc: 'We reply directly on WhatsApp to confirm availability and share directions.' },
    ],
    directContactTitle: 'Direct Contact',
    directContactDesc: 'Planning a larger group or have a specific question? Reach us directly on WhatsApp.',

    ask: 'Inquiries:',
    foot: '📍 Aïn El Kasab, Benslimane region, Morocco | A full day of nature and authenticity',
    m_h: 'Visit Request – rihlabymohamed',
    m_n: 'Name',
    m_t: 'Phone',
    m_c: 'Departure City',
    m_tr: 'Transport',
    m_d: 'Date',
    m_ty: 'Visit Type',
    m_a: 'Adults',
    m_k: 'Children 6-12',
    m_b: 'Under 5 yrs',
    m_s: 'Special needs',
    m_e: 'Estimated Total',
    m_no: 'Notes',
    trv: { car: 'We have a car', need: 'Need transport' },
  },

  es: {
    code: 'es',
    nativeLabel: 'Español',
    shortLabel: 'ES',
    docTitle: 'rihlabymohamed – Escapada natural de un día en Aïn El Kasab, Benslimane',
    brandName: 'rihlabymohamed',
    nav: {
      home: 'Inicio',
      experience: 'Programa y Comida',
      spaces: 'Lugar y Tarifas',
      reserve: 'Reservar',
    },
    themeLabel: 'Cambiar tema',
    menuToggle: 'Menú',
    nextPage: 'Página siguiente',
    prevPage: 'Página anterior',

    loc: '📍 Aïn El Kasab, región de Benslimane, Marruecos',
    title: 'rihlabymohamed',
    tag: 'Una escapada natural auténtica en el corazón del bosque',
    desc: 'Aléjate del ruido de la ciudad y disfruta de un día completo de descanso, naturaleza y auténtica gastronomía rural marroquí.',
    cta: 'Reserva tu visita',
    notice: '⚠️ Aviso importante: No hay alojamiento ni alquiler nocturno – es una excursión de un solo día',

    h1: '¿Qué te espera?',
    c1t: 'Desayuno rural auténtico',
    c1d: 'Msemen, baghrir, aceite de oliva, amlou, miel natural y té a la menta',
    c2t: 'Almuerzo tradicional',
    c2d: 'Tayín artesanal, pollo campero (beldi), ensaladas marroquíes y verduras frescas',
    c3t: 'Paseo por la naturaleza',
    c3d: 'Recorrido entre vegetación, aire puro y paisajes abiertos',
    c4t: 'Para todos',
    c4d: 'Ideal para familias, parejas y amigos a precios accesibles',
    homeFactsTitle: 'Resumen del día',
    homeFacts: [
      { label: 'Modalidad', value: 'Excursión de un día completo (sin pernocta)' },
      { label: 'Comidas incluidas', value: 'Desayuno beldi + Almuerzo + Té a la menta' },
      { label: 'Ubicación', value: 'Aïn El Kasab, región de Benslimane' },
      { label: 'Tarifas', value: '220 DH adultos · 100 DH niños (6–12 años)' },
    ],
    homeExploreTitle: 'Explora toda la información',
    homeExploreSub: 'Consulta el programa del día, recorre las instalaciones y tarifas, o envía tu solicitud por WhatsApp.',
    homeExploreCards: [
      {
        page: 'experience',
        badge: '01 · Programa y Comida',
        title: 'Horario del día y mesa tradicional',
        desc: 'Descubre el ritmo de la jornada desde la mañana hasta el atardecer y cada plato del menú beldi.',
        action: 'Ver el programa',
      },
      {
        page: 'spaces',
        badge: '02 · Lugar y Tarifas',
        title: 'Galería de espacios y precios claros',
        desc: 'Mira el rincón de cerámica, el jardín, la piscina, las jaimas marroquíes y todo lo que incluye tu entrada.',
        action: 'Ver lugar y tarifas',
      },
      {
        page: 'reserve',
        badge: '03 · Reserva directa',
        title: 'Registra tu visita por WhatsApp',
        desc: 'Calcula el total estimado para tu grupo al instante y envía tu mensaje directo por WhatsApp.',
        action: 'Ir al formulario',
      },
    ],

    expPageBadge: 'Escapada de un día en Benslimane',
    expPageTitle: 'La experiencia y cocina tradicional',
    expPageSub: 'Un día entero para desconectar entre aire puro, hospitalidad marroquí y sabores caseros del campo.',
    itineraryTitle: 'Así transcurre tu día',
    itinerarySub: 'Pensado para disfrutar sin prisas lejos del bullicio urbano',
    itinerary: [
      {
        time: 'Mañana · Bienvenida',
        title: 'Desayuno beldi al aire libre',
        desc: 'Comienza con msemen y baghrir recién hechos, aceite de oliva puro, amlou, miel natural y té a la menta fresca.',
        highlight: 'Sabores artesanales',
      },
      {
        time: 'Media mañana · Naturaleza',
        title: 'Paseo por el bosque y jardín',
        desc: 'Camina entre árboles y zonas verdes, descansa junto a la piscina y haz fotos en el rincón de cerámica tradicional.',
        highlight: 'Aire puro y calma',
      },
      {
        time: 'Mediodía · Mesa principal',
        title: 'Almuerzo tradicional marroquí',
        desc: 'Disfruta de un tayín cocinado a fuego lento con pollo campero beldi, ensaladas marroquíes y verduras frescas.',
        highlight: 'Tayín y pollo beldi',
      },
      {
        time: 'Tarde · Sobremesa',
        title: 'Descanso bajo las jaimas marroquíes',
        desc: 'Relájate bajo las jaimas tradicionales mientras cae la tarde en el jardín con un té caliente antes de volver.',
        highlight: 'Ambiente al atardecer',
      },
    ],
    menuTitle: 'En nuestra mesa tradicional',
    menuBreakfastTitle: 'Desayuno beldi de la mañana',
    menuBreakfastItems: [
      { title: 'Msemen y Baghrir caseros', desc: 'Preparados al momento y servidos calientes para empezar el día.' },
      { title: 'Aceite de oliva, amlou y miel', desc: 'Productos tradicionales llenos de sabor auténtico rural.' },
      { title: 'Té marroquí a la menta', desc: 'Infusión clásica con menta fresca del jardín.' },
    ],
    menuLunchTitle: 'Almuerzo rural tradicional',
    menuLunchItems: [
      { title: 'Tayín tradicional', desc: 'Cocinado lentamente con especias naturales al estilo marroquí.' },
      { title: 'Pollo campero (Beldi)', desc: 'Elaborado con esmero según la receta tradicional de la zona.' },
      { title: 'Ensaladas y verduras frescas', desc: 'Variedad de ensaladas marroquíes y productos frescos de temporada.' },
    ],
    guideTitle: 'Información práctica para tu visita',
    guideItems: [
      {
        title: 'Excursión de un solo día (sin alojamiento)',
        desc: 'El espacio no dispone de habitaciones ni alquiler nocturno; la experiencia está diseñada para disfrutar de día.',
      },
      {
        title: 'Cerca de Casablanca y Rabat',
        desc: 'Ubicado en la zona de Aïn El Kasab (región de Benslimane), ideal para una escapada natural cómoda sin largos desplazamientos.',
      },
      {
        title: 'Ideal para familias y amigos',
        desc: 'Entorno tranquilo y acogedor para familias, parejas, amigos y grupos organizados.',
      },
      {
        title: 'Acceso gratuito inclusivo',
        desc: 'Entrada gratuita para menores de 5 años y personas con necesidades especiales.',
      },
    ],
    expCta: 'Ver lugar y tarifas',

    spacesPageBadge: 'Galería del lugar y tarifas claras',
    spacesPageTitle: 'El lugar y las tarifas',
    spacesPageSub: 'Conoce cada rincón del recinto y consulta los precios transparentes por edad.',
    h4: 'El lugar',
    galleryHint: 'Haz clic en cualquier foto para ampliarla',
    closeModal: 'Cerrar',
    g1: 'Cerámica tradicional al atardecer',
    g2: 'El jardín al crepúsculo',
    g3: 'La zona de piscina',
    g4: 'Las jaimas marroquíes',
    morePhotosTitle: 'Más fotos del recinto',
    extraGallery: {
      e1: 'Tayines y cerámica artesanal al atardecer',
      e2: 'Tienda en el lugar con todo tipo de productos',
      e3: 'Piscina y sombrillas',
      e4: 'Tumbonas y descanso junto al agua',
      e5: 'Árboles y zonas verdes del jardín',
      e6: 'Salón marroquí tradicional',
      e7: 'Acogedor rincón marroquí interior',
      e8: 'Cocina y zona de mesa',
    },
    spaceDetails: [
      {
        id: 'g1',
        title: 'Rincón de cerámica tradicional',
        subtitle: 'Encanto artesanal marroquí',
        desc: 'Piezas de barro cocido y detalles tradicionales que cobran una luz dorada especial al atardecer.',
      },
      {
        id: 'g2',
        title: 'El jardín al crepúsculo',
        subtitle: 'Sombra y vegetación',
        desc: 'Senderos rodeados de árboles y plantas donde caminar con tranquilidad y respirar aire limpio.',
      },
      {
        id: 'g3',
        title: 'La zona de piscina',
        subtitle: 'Pausa refrescante',
        desc: 'Espacio abierto junto a la piscina para descansar y refrescarse durante la jornada.',
      },
      {
        id: 'g4',
        title: 'Las jaimas marroquíes',
        subtitle: 'Hospitalidad cómoda',
        desc: 'Amplias jaimas tradicionales a la sombra para compartir las comidas y el té en grupo o en familia.',
      },
    ],
    h2: 'Tarifas',
    p1: 'Mayores de 12 años',
    p2: 'De 6 a 12 años',
    p3: 'Menores de 5 años',
    p4: 'Necesidades especiales',
    free: 'Gratis',
    dh: 'DH',
    includedTitle: '¿Qué incluye tu entrada?',
    includedItems: [
      'Acceso durante todo el día al jardín, zonas verdes y áreas de descanso',
      'Desayuno beldi auténtico con té a la menta',
      'Almuerzo completo (tayín, pollo beldi, ensaladas marroquíes y verduras frescas)',
      'Estancia bajo las jaimas marroquíes en un ambiente tranquilo',
    ],
    transportTitle: 'Cómo llegar y transporte',
    transportCards: [
      {
        badge: '🚗 En coche propio',
        title: 'Llegada directa a Benslimane',
        desc: 'Puedes venir con tu vehículo particular; te enviaremos la ubicación exacta por WhatsApp al registrar tu visita.',
      },
      {
        badge: '🚌 Necesitas transporte',
        title: 'Coordinación según tu ciudad',
        desc: 'Si no tienes coche, marca «No, necesitamos transporte» e indica tu ciudad de salida en el formulario para orientarte.',
      },
    ],
    spacesCta: 'Reserva tu visita',

    reservePageBadge: 'Registro rápido por WhatsApp',
    h3: 'Reserva tu visita',
    sub: 'Completa tus datos y te responderemos por WhatsApp',
    l_name: 'Nombre completo *',
    ph_name: 'Mohamed Alaoui',
    l_tel: 'Teléfono (WhatsApp) *',
    ph_tel: '0612345678',
    l_city: 'Ciudad de salida *',
    ph_city: 'Casablanca',
    l_tr: '¿Disponéis de transporte propio? *',
    tr1: '✅ Sí, tenemos coche',
    tr2: '🚌 No, necesitamos transporte',
    l_date: 'Fecha de la visita *',
    l_type: 'Tipo de visita *',
    choose: 'Elegir',
    t1: 'Familia',
    t2: 'Pareja',
    t3: 'Amigos',
    t4: 'Grupo',
    l_a: 'Adultos (+12 años)',
    l_k: 'Niños (6-12 años)',
    l_b: 'Menores de 5 años (gratis)',
    l_s: 'Necesidades especiales (gratis)',
    l_note: 'Observaciones',
    ph_note: 'Cualquier petición o aclaración...',
    est: 'Total estimado',
    send: 'Enviar solicitud por WhatsApp',
    submitting: 'Validando datos...',
    serverError: 'No se pudo enviar la solicitud en este momento. Inténtalo de nuevo.',
    fixErrors: 'Por favor, corrige los campos marcados en rojo.',
    refCode: 'Referencia:',
    successBanner: '¡Tus datos han sido validados correctamente!',
    e_req: 'Por favor, completa los campos obligatorios.',
    e_ppl: 'Añade al menos una persona.',
    waReadyTitle: 'Verificado – Tu mensaje de WhatsApp está listo',
    waReadyDesc: 'Pulsa el botón inferior para abrir WhatsApp con tu resumen ya redactado, o copia el texto.',
    openWa: 'Abrir WhatsApp y enviar',
    copyMsg: 'Copiar mensaje',
    copied: '¡Copiado!',
    editForm: 'Editar datos',
    reserveChecklistTitle: 'Antes de enviar',
    reserveChecklist: [
      { title: 'Excursión de un solo día', desc: 'Recuerda que la reserva corresponde a una jornada de día sin pernocta.' },
      { title: 'Cálculo al instante', desc: '220 DH mayores de 12 años, 100 DH de 6 a 12 años, gratis menores de 5 y necesidades especiales.' },
      { title: 'Confirmación por WhatsApp', desc: 'Te respondemos directamente por WhatsApp para confirmar la fecha y enviarte la ubicación.' },
    ],
    directContactTitle: 'Contacto directo',
    directContactDesc: '¿Tienes dudas sobre un grupo grande o una fecha concreta? Escríbenos por WhatsApp.',

    ask: 'Información:',
    foot: '📍 Aïn El Kasab, región de Benslimane, Marruecos | Un día entero de naturaleza y autenticidad',
    m_h: 'Solicitud de visita – rihlabymohamed',
    m_n: 'Nombre',
    m_t: 'Teléfono',
    m_c: 'Ciudad de salida',
    m_tr: 'Transporte',
    m_d: 'Fecha',
    m_ty: 'Tipo',
    m_a: 'Adultos',
    m_k: 'Niños 6-12 años',
    m_b: 'Menores de 5 años',
    m_s: 'Necesidades especiales',
    m_e: 'Total estimado',
    m_no: 'Observaciones',
    trv: { car: 'Tenemos coche', need: 'Necesitamos transporte' },
  },
};
