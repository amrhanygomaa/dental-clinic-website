import { arSchemaJson, enSchemaJson } from './schema';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  body: string;
  photo?: string;
  photoFocus: string;
  photoCaption?: string;
  alt: string;
  askText: string;
  featured?: boolean;
}

export interface ReelItem {
  id: string;
  title: string;
  duration: string;
  poster: string;
  alt: string;
  instagramUrl: string;
}

export interface FactItem {
  icon: 'map-pin' | 'check' | 'clock';
  title: string;
  subtitle: string;
}

export interface PartnerItem {
  name: string;
  src: string;
  width: number;
  height: number;
  optical: number;
  financingSrc?: string;
}

export interface BeforeAfterCase {
  id: string;
  tabLabel: string;
  thumbSrc: string;
  beforeSrc: string;
  afterSrc: string;
  beforeAlt: string;
  afterAlt: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ClinicImage {
  src: string;
  width: number;
  height: number;
}

export interface ClinicIdentity {
  name: string;
  logo: ClinicImage;
  heroImage: ClinicImage & { contained?: boolean };
  visitImage?: ClinicImage;
  installmentImage?: ClinicImage;
  signatures?: { main: ClinicImage; doctor: ClinicImage; visit: ClinicImage };
  phones: { number: string; label: string }[];
  bookingUrl: string;
  financingUrl?: string;
  mapUrl: string;
  reviewsUrl?: string;
  favicon?: string;
  facebook?: string;
  instagram?: string;
  previewLabel?: string;
}

export interface SiteContent {
  lang: 'ar' | 'en';
  dir: 'rtl' | 'ltr';
  clinic: ClinicIdentity;
  meta: {
    title: string;
    description: string;
    canonical: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    ogImageAlt: string;
    ogLocale: string;
    ogLocaleAlt: string;
    jsonLd?: object;
    llmsUrl?: string;
  };
  skipLink: string;
  nav: {
    brandSubtitle: string;
    links: { label: string; href: string }[];
    langSwitchLabel: string;
    langSwitchHref: string;
    bookLabel: string;
  };
  hero: {
    titleLines: { text: string; accent?: string; accentFirst?: boolean }[];
    lead: string;
    bookWhatsApp: string;
    callUs: string;
    installmentsPill: string;
    featureHref?: string;
    doctorName: string;
    doctorRole: string;
    doctorPlace: string;
    doctorAlt: string;
  };
  partners: {
    label: string;
    items: PartnerItem[];
  };
  doctor: {
    label: string;
    count: string;
    headingSr: string;
    signatureCaption: string;
    cta: string;
    words: { text: string; isAccent?: boolean; isMark?: boolean }[];
    facts: FactItem[];
  };
  reels: {
    label: string;
    count: string;
    heading: string;
    headingAccent: string;
    lead: string;
    items: ReelItem[];
    followLabel: string;
    watchOnInstagram: string;
    dialogClose: string;
    dialogNote: string;
  };
  services: {
    label: string;
    count: string;
    heading: string;
    headingAccent: string;
    lead: string;
    items: ServiceItem[];
    moreLabel: string;
  };
  installments: {
    label: string;
    count: string;
    headingPre: string;
    headingRing: string;
    lead: string;
    doctorAlt: string;
    steps: { number: number; title: string; desc: string }[];
    cta: string;
    note: string;
  };
  beforeAfter: {
    label: string;
    count: string;
    headingPre: string;
    headingAccent: string;
    lead: string;
    beforePill: string;
    afterPill: string;
    rangeAria: string;
    valueTemplate: string;
    cases: BeforeAfterCase[];
    cta: string;
  };
  faq: {
    label: string;
    count: string;
    headingPre: string;
    headingAccent: string;
    moreLabel: string;
    items: FAQItem[];
  };
  visit: {
    label: string;
    count: string;
    headingPre: string;
    headingAccent: string;
    tagline: string;
    bookCta: string;
    callCta: string;
    addressTitle: string;
    addressText: string;
    callTitle: string;
    hoursTitle: string;
    hoursText: string;
    hoursBadge: string;
    hoursNote: string;
    whatsappTitle: string;
    emailTitle: string;
    emailText: string;
    mapAddress: string;
    openMap: string;
    landmarks: string;
  };
  footer: {
    tagline: string;
    clinicHeading: string;
    followHeading: string;
    copyright: string;
    trademarks: string;
    backToTop: string;
    madeBy: string;
    madeByUrl: string;
    links?: { label: string; href: string }[];
  };
  stickyBooking: {
    whatsapp: string;
    call: string;
  };
}

type OptionalSections = 'partners' | 'reels' | 'installments' | 'beforeAfter';

export interface ClinicReviewSection {
  heading: string;
  source: { label: string; url: string };
  googleLabel: string;
  items: { quote: string; date: string; dateLabel: string }[];
}

export type ClinicPageContent = Omit<SiteContent, OptionalSections> &
  Partial<Pick<SiteContent, OptionalSections>> & {
    compact?: boolean;
    reviews?: ClinicReviewSection;
  };

const dentStation: ClinicIdentity = {
  name: 'DentStation',
  logo: { src: '/brand/logo.webp', width: 930, height: 450 },
  heroImage: { src: '/images/hero-cutout.webp', width: 720, height: 1280 },
  visitImage: { src: '/images/visit-portrait.webp', width: 192, height: 192 },
  installmentImage: { src: '/images/installments-doctor.webp', width: 600, height: 1067 },
  signatures: {
    main: { src: '/brand/signature.webp', width: 1740, height: 240 },
    doctor: { src: '/brand/signature-doctor.webp', width: 1740, height: 240 },
    visit: { src: '/brand/signature-white.webp', width: 1740, height: 240 },
  },
  phones: [
    { number: '+201012564677', label: '+20 10 12564677' },
    { number: '+20663240325', label: '+20 66 324 0325' },
  ],
  bookingUrl: `https://wa.me/201012564677?text=${encodeURIComponent('السلام عليكم، أنا جاي من موقع DentStation وعايز أحجز كشف.')}`,
  financingUrl: `https://wa.me/201012564677?text=${encodeURIComponent('السلام عليكم، أنا جاي من موقع DentStation وعايز أسأل عن أنظمة التقسيط.')}`,
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('مسجد التوفيقي بورسعيد')}`,
  facebook: 'https://www.facebook.com/Dentstation.Clinic',
  instagram: 'https://www.instagram.com/dentstation.clinic',
  favicon: '/favicon.svg',
};

export const contentAr: SiteContent = {
  lang: 'ar',
  dir: 'rtl',
  clinic: dentStation,
  meta: {
    title: 'د. محمود عاشور | عيادة أسنان في بورسعيد — DentStation',
    description: 'د. محمود عاشور، طبيب أسنان في بورسعيد: زراعة، فينيرز، تنظيف جير، تقويم أطفال، حشو وتركيبات. التقسيط متاح. احجز كشف على واتساب.',
    canonical: 'https://dentstation.elbedwehy.tech/',
    ogTitle: 'د. محمود عاشور | عيادة أسنان في بورسعيد — DentStation',
    ogDescription: 'د. محمود عاشور، طبيب أسنان في بورسعيد: زراعة، فينيرز، تنظيف جير، تقويم أطفال، حشو وتركيبات. التقسيط متاح. احجز كشف على واتساب.',
    ogImage: 'https://dentstation.elbedwehy.tech/og/ar.png',
    ogImageAlt: 'د. محمود عاشور — DentStation، بورسعيد',
    ogLocale: 'ar_EG',
    ogLocaleAlt: 'en_US',
    jsonLd: arSchemaJson,
    llmsUrl: 'https://dentstation.elbedwehy.tech/llms.txt',
  },
  skipLink: 'تخطّى للمحتوى',
  nav: {
    brandSubtitle: 'طبيب أسنان — جراحة وتجميل الأسنان',
    links: [
      { label: 'الدكتور', href: '#doctor' },
      { label: 'الخدمات', href: '#services' },
      { label: 'التقسيط', href: '#installments' },
      { label: 'الأسئلة', href: '#faq' },
    ],
    langSwitchLabel: 'English',
    langSwitchHref: '/en/',
    bookLabel: 'احجز',
  },
  hero: {
    titleLines: [
      { text: 'تستاهل', accent: 'ابتسامتك', accentFirst: true },
      { text: 'خطة صح…' },
      { text: 'من أول كشف' },
    ],
    lead: 'أنا د. محمود عاشور. بكشف الأول، وأشرحلك حالتك بالراحة، وبعدين نختار مع بعض العلاج اللي يناسبك.',
    bookWhatsApp: 'احجز كشف على واتساب',
    callUs: 'اتصل بنا',
    installmentsPill: 'التقسيط متاح',
    doctorName: 'د. محمود عاشور',
    doctorRole: 'طبيب أسنان — جراحة وتجميل الأسنان',
    doctorPlace: 'DentStation — بورسعيد',
    doctorAlt: 'د. محمود عاشور، طبيب أسنان، قاعد بسكراب كحلي وبيبتسم',
  },
  partners: {
    label: 'بنقبل التقسيط مع',
    items: [
      { name: 'valU', src: '/images/partners/valu.svg', width: 73, height: 16, optical: 0.9 },
      { name: 'Souhoola', src: '/images/partners/souhoola.svg', width: 252, height: 48, optical: 0.85 },
      { name: 'فرصة', src: '/images/partners/forsa.webp', width: 166, height: 63, optical: 1.15 },
      { name: 'seven', src: '/images/partners/seven.webp', width: 132, height: 59, optical: 1.2 },
      { name: 'Contact', src: '/images/partners/contact.webp', width: 973, height: 264, optical: 0.95 },
      { name: 'halan', src: '/images/partners/halan.svg', width: 2620, height: 792, optical: 1 },
      { name: 'أمان', src: '/images/partners/aman.webp', width: 381, height: 342, optical: 1.55, financingSrc: '/images/partners/aman-mono.webp' },
    ],
  },
  doctor: {
    label: 'الدكتور',
    count: '(01)',
    headingSr: 'عن د. محمود عاشور',
    signatureCaption: 'د. محمود عاشور — طبيب أسنان',
    cta: 'اتفرج عليه بيشرح ↓',
    words: [
      { text: 'أنا' }, { text: 'د.' }, { text: 'محمود' }, { text: 'عاشور،' },
      { text: 'طبيب' }, { text: 'أسنان' }, { text: 'في' }, { text: 'بورسعيد.' },
      { text: 'شغلي' }, { text: 'إني' }, { text: 'أكتشف' }, { text: 'المشكلة' },
      { text: 'بدري', isAccent: true }, { text: '،' },
      { text: 'وأشرحهالك' }, { text: 'بالراحة،' }, { text: 'وأعالجها' },
      { text: 'بأبسط' }, { text: 'طريقة' }, { text: 'تناسبك…' },
      { text: 'لأن' }, { text: 'اللي' }, { text: 'بتوفّره' }, { text: 'في' },
      { text: 'الكشف' }, { text: 'النهارده،' },
      { text: 'بتدفعه بكرة أضعاف', isMark: true }, { text: '.' },
    ],
    facts: [
      { icon: 'map-pin', title: 'في بورسعيد', subtitle: 'شارع الثلاثيني، بجوار مسجد التوفيقي' },
      { icon: 'check', title: 'التقسيط متاح', subtitle: 'مع 7 شركات' },
      { icon: 'clock', title: 'الكشف بيحدد الخطة', subtitle: 'مفيش علاج قبل التشخيص' },
    ],
  },
  reels: {
    label: 'اتفرج على الدكتور',
    count: '(02)',
    heading: 'بيشرحلك',
    headingAccent: 'قبل',
    lead: 'فيديوهات قصيرة من صفحتنا، بتجاوب على أكتر أسئلة بتوصلنا.',
    items: [
      {
        id: 'DfAnSQzorMP',
        title: 'علاج الأسنان بقى غالي؟ أنا عندي الحل',
        duration: '0:48',
        poster: '/images/reels/DfAnSQzorMP.webp',
        alt: 'د. محمود عاشور واقف في عيادته وماسك التابلت',
        instagramUrl: 'https://www.instagram.com/reel/DfAnSQzorMP/',
      },
      {
        id: 'Db6fyt6FLbt',
        title: 'الفينيرز مش بس للتجميل',
        duration: '1:05',
        poster: '/images/reels/Db6fyt6FLbt.webp',
        alt: 'د. محمود عاشور قاعد في عيادته وبيشرح',
        instagramUrl: 'https://www.instagram.com/reel/Db6fyt6FLbt/',
      },
      {
        id: 'DeSGoJoCIKQ',
        title: 'مش دايماً الخلع هو الحل',
        duration: '1:00',
        poster: '/images/reels/DeSGoJoCIKQ.webp',
        alt: 'د. محمود عاشور قاعد في عيادته وبيشرح',
        instagramUrl: 'https://www.instagram.com/reel/DeSGoJoCIKQ/',
      },
      {
        id: 'DVrbSxRje0v',
        title: 'معظم الناس بتستنى الوجع… ما تستناش',
        duration: '0:42',
        poster: '/images/reels/DVrbSxRje0v.webp',
        alt: 'د. محمود عاشور قاعد بسكراب كحلي قدام خلفية بيضا',
        instagramUrl: 'https://www.instagram.com/reel/DVrbSxRje0v/',
      },
    ],
    followLabel: 'تابع الدكتور',
    watchOnInstagram: 'ش knowه على إنستجرام',
    dialogClose: 'اقفل',
    dialogNote: 'الفيديو بالعامية المصرية.',
  },
  services: {
    label: 'الخدمات',
    count: '(03)',
    heading: 'اللي بنعمله في',
    headingAccent: 'العيادة',
    lead: 'كل علاج بيبدأ بكشف. الكشف هو اللي بيحدد حالتك تنفع لإيه.',
    items: [
      {
        id: '0',
        number: '01',
        name: 'زراعة الأسنان',
        body: 'بديل ثابت للسنة اللي اتخلعت: زرعة في العظم، وعليها تركيبة شكلها طبيعي. الكشف والأشعة بيحددوا حالتك تنفع ولا لأ.',
        photo: '/images/services/01-implants.webp',
        photoFocus: '55% 50%',
        alt: 'إيدين الدكتور بتشرح للمريض موديل فك فيه زرعة وتركيبة',
        askText: 'اسأل عن زراعة الأسنان على واتساب',
        featured: true,
      },
      {
        id: '1',
        number: '02',
        name: 'الفينيرز',
        body: 'طبقة رفيعة على وش السنان بتصلّح اللون والشكل والمسافات. ومش بس للتجميل؛ أحياناً بتبقى جزء من حل مشكلة في العضّة.',
        photo: '/images/services/02-veneers.webp',
        photoFocus: '45% 45%',
        alt: 'مقارنة لون السنان بدليل الألوان قبل الفينيرز',
        askText: 'اسأل عن الفينيرز على واتساب',
        featured: true,
      },
      {
        id: '2',
        number: '03',
        name: 'تنظيف الجير والتلميع',
        body: 'الجير هو اللي بيعمل التهاب اللثة والمسافات، مش التنظيف. جلسة كل 6 شهور كفاية في أغلب الحالات.',
        photo: '/images/services/03-scaling.webp',
        photoFocus: '45% 45%',
        alt: 'جلسة تنظيف جير لمريض قاعد على الكرسي',
        askText: 'اسأل عن تنظيف الجير والتلميع على واتساب',
        featured: true,
      },
      {
        id: '3',
        number: '04',
        name: 'تقويم الأطفال',
        body: 'متابعة نمو الفك والسنان بدري بتسهّل العلاج بعدين.',
        photo: '/images/services/04-kids-ortho.webp',
        photoFocus: '55% 50%',
        alt: 'طفلة بتضحك على كرسي الأسنان ومامتها جنبها والدكتور بيوريها موديل سنان',
        askText: 'اسأل عن تقويم الأطفال على واتساب',
        featured: true,
      },
      {
        id: '4',
        number: '05',
        name: 'الحشو والتركيبات',
        body: 'حشو تجميلي بلون السنة، وعلاج عصب، وتركيبات. ولو الحشو بيتكسر على طول، بندوّر على السبب، زي الجزّ على السنان أثناء النوم.',
        photo: '/images/services/05-fillings-crowns.webp',
        photoFocus: '50% 55%',
        alt: 'تركيبة سيراميك في إيد الدكتور وقدامها موديل سنان المريض',
        askText: 'اسأل عن الحشو والتركيبات على واتساب',
      },
      {
        id: '5',
        number: '06',
        name: 'الخلع والجراحة',
        body: 'الخلع مش دايماً الحل الأمثل. ولما يكون لازم، بيتعمل بعناية.',
        photo: '/images/services/06-surgery.webp',
        photoFocus: '50% 55%',
        alt: 'تجهيز أدوات معقمة قبل عملية خلع',
        askText: 'اسأل عن الخلع والجراحة على واتساب',
      },
      {
        id: '6',
        number: '07',
        name: 'الكشف',
        body: 'الخطوة الأولى لأي علاج: كشف وتشخيص وخطة واضحة، وتعرف كل حاجة قبل ما تبدأ.',
        photo: '/images/services/07-checkup.webp',
        photoFocus: '50% 45%',
        alt: 'الدكتور بيشرح الأشعة البانوراما للمريضة',
        askText: 'اسأل عن الكشف على واتساب',
      },
    ],
    moreLabel: 'خدمات تانية',
  },
  installments: {
    label: 'التقسيط',
    count: '(04)',
    headingPre: 'عالج أسنانك دلوقتي… ',
    headingRing: 'بالتقسيط',
    lead: 'بنقبل التقسيط مع أكثر من شركة. اسألنا على الواتساب عن الأنظمة المتاحة لحالتك.',
    doctorAlt: 'د. محمود عاشور بيبتسم وبيشرح',
    steps: [
      { number: 1, title: 'كشف وخطة واضحة', desc: 'تعرف حالتك محتاجة إيه قبل أي حاجة.' },
      { number: 2, title: 'اختار الشركة اللي تناسبك', desc: 'من الشركات اللي بنتعامل معاها.' },
      { number: 3, title: 'ابدأ العلاج وقسّط', desc: 'حسب نظام الشركة.' },
    ],
    cta: 'اسأل عن التقسيط على واتساب',
    note: 'الأنظمة والشروط حسب كل شركة.',
  },
  beforeAfter: {
    label: 'قبل وبعد',
    count: '(05)',
    headingPre: 'حالات من',
    headingAccent: 'العيادة',
    lead: 'صور حقيقية لمرضى العيادة، منشورة بموافقتهم. كل حالة ليها خطة مختلفة، والنتيجة بتختلف من حالة للتانية.',
    beforePill: 'قبل',
    afterPill: 'بعد',
    rangeAria: 'اسحب للمقارنة بين قبل وبعد',
    valueTemplate: '{n}% قبل',
    cases: [
      {
        id: '1',
        tabLabel: 'حالة 1',
        thumbSrc: '/images/before-after/1-after-thumb.webp',
        beforeSrc: '/images/before-after/1-before.webp',
        afterSrc: '/images/before-after/1-after.webp',
        beforeAlt: 'حالة 1 قبل العلاج: صورة قريبة للسنان',
        afterAlt: 'حالة 1 بعد العلاج',
      },
      {
        id: '2',
        tabLabel: 'حالة 2',
        thumbSrc: '/images/before-after/2-after-thumb.webp',
        beforeSrc: '/images/before-after/2-before.webp',
        afterSrc: '/images/before-after/2-after.webp',
        beforeAlt: 'حالة 2 قبل العلاج: صورة قريبة للسنان',
        afterAlt: 'حالة 2 بعد العلاج',
      },
      {
        id: '3',
        tabLabel: 'حالة 3',
        thumbSrc: '/images/before-after/3-after-thumb.webp',
        beforeSrc: '/images/before-after/3-before.webp',
        afterSrc: '/images/before-after/3-after.webp',
        beforeAlt: 'حالة 3 قبل العلاج: صورة قريبة للسنان',
        afterAlt: 'حالة 3 بعد العلاج',
      },
      {
        id: '4',
        tabLabel: 'حالة 4',
        thumbSrc: '/images/before-after/4-after-thumb.webp',
        beforeSrc: '/images/before-after/4-before.webp',
        afterSrc: '/images/before-after/4-after.webp',
        beforeAlt: 'حالة 4 قبل العلاج: صورة قريبة للسنان',
        afterAlt: 'حالة 4 بعد العلاج',
      },
    ],
    cta: 'عايز تعرف حالتك تنفع لإيه؟ احجز كشف',
  },
  faq: {
    label: 'أسئلة شائعة',
    count: '(06)',
    headingPre: 'أسئلة بتوصلنا',
    headingAccent: 'كتير',
    moreLabel: 'سؤالك مش هنا؟ ابعته على واتساب',
    items: [
      {
        question: 'كل قد إيه لازم أكشف على سناني؟',
        answer: 'كل 6 شهور في أغلب الحالات. الكشف الدوري بيلاقي التسوس قبل ما يوجع، وعلاجه ساعتها أبسط وأقل تكلفة.',
      },
      {
        question: 'تنظيف الجير بيوسّع المسافات بين السنان؟',
        answer: 'لأ. الجير المتراكم هو اللي بيعمل التهاب في اللثة ويآكل العظم حوالين السنة، والمسافات بتبان بعد ما الجير يتشال. التنظيف بيوقف المشكلة.',
      },
      {
        question: 'أنا بغسل سناني كل يوم، محتاج تنظيف جير؟',
        answer: 'الغسيل مهم، بس مش بيشيل الجير المتراكم. لو لثتك بتنزف أو فيه ريحة، محتاج كشف.',
      },
      {
        question: 'السنة بتوجعني، كده لازم تتخلع؟',
        answer: 'مش دايماً. في حالات كتير السنة ممكن تتلحق بحشو أو علاج عصب. الكشف والأشعة هما اللي بيحددوا.',
      },
      {
        question: 'الفينيرز تنفع لمين؟',
        answer: 'لمشاكل اللون والشكل والمسافات، وأحياناً كجزء من علاج مشكلة في العضّة. مش كل حالة تنفع، والكشف بيحدد.',
      },
      {
        question: 'ينفع أقسّط العلاج؟',
        answer: 'أيوه. بنقبل التقسيط مع valU وSouhoola وفرصة وseven وContact وhalan وأمان. الأنظمة حسب كل شركة، واسألنا على الواتساب.',
      },
      {
        question: 'الكشف بكام؟',
        answer: 'ابعتلنا على الواتساب وهنرد عليك بالتفاصيل.',
      },
      {
        question: 'لو عندي ألم مفاجئ أعمل إيه؟',
        answer: 'ابعتلنا على الواتساب في مواعيد العيادة، وهنحاول نديك أقرب ميعاد متاح.',
      },
    ],
  },
  visit: {
    label: 'زورنا',
    count: '(07)',
    headingPre: 'ابعتلي على الواتساب… ونبدأ',
    headingAccent: 'بكشف',
    tagline: 'ابتسامتك تهمّنا',
    bookCta: 'احجز كشف على واتساب',
    callCta: 'اتصل بنا',
    addressTitle: 'العنوان',
    addressText: 'شارع الثلاثيني، بجوار مسجد التوفيقي — بورسعيد',
    callTitle: 'اتصل',
    hoursTitle: 'المواعيد',
    hoursText: 'السبت – الخميس: 4 م – 10 م · الجمعة إجازة',
    hoursBadge: 'مواعيد مبدئية — اتصل للتأكيد',
    hoursNote: 'يُفضّل الحجز المسبق',
    whatsappTitle: 'واتساب',
    emailTitle: 'إيميل',
    emailText: 'dentstationclinic@gmail.com',
    mapAddress: 'شارع الثلاثيني، بجوار مسجد التوفيقي — بورسعيد',
    openMap: 'افتح الخريطة',
    landmarks: 'إزاي توصلنا: جنب مسجد التوفيقي، وقريب من معصرة فراولة وروبين للملابس.',
  },
  footer: {
    tagline: 'ابتسامتك تهمّنا',
    clinicHeading: 'العيادة',
    followHeading: 'تابعنا',
    copyright: '© 2026 DentStation — د. محمود عاشور',
    trademarks: 'أسماء وعلامات شركات التقسيط ملك أصحابها.',
    backToTop: 'لفوق ↑',
    madeBy: 'made by dartech',
    madeByUrl: 'https://dartecheg.com',
  },
  stickyBooking: {
    whatsapp: 'احجز على واتساب',
    call: 'اتصل',
  },
};

export const contentEn: SiteContent = {
  lang: 'en',
  dir: 'ltr',
  clinic: dentStation,
  meta: {
    title: 'Dr. Mahmoud Ashour | Dentist in Port Said — DentStation',
    description: "Dr. Mahmoud Ashour, dentist in Port Said: implants, veneers, scaling, children's orthodontics, fillings and crowns. Installments available. Book on WhatsApp.",
    canonical: 'https://dentstation.elbedwehy.tech/en/',
    ogTitle: 'Dr. Mahmoud Ashour | Dentist in Port Said — DentStation',
    ogDescription: "Dr. Mahmoud Ashour, dentist in Port Said: implants, veneers, scaling, children's orthodontics, fillings and crowns. Installments available. Book on WhatsApp.",
    ogImage: 'https://dentstation.elbedwehy.tech/og/en.png',
    ogImageAlt: 'Dr. Mahmoud Ashour — DentStation, Port Said',
    ogLocale: 'en_US',
    ogLocaleAlt: 'ar_EG',
    jsonLd: enSchemaJson,
    llmsUrl: 'https://dentstation.elbedwehy.tech/llms.txt',
  },
  skipLink: 'Skip to content',
  nav: {
    brandSubtitle: 'Dentist — Oral Surgery & Cosmetic Dentistry',
    links: [
      { label: 'The Doctor', href: '#doctor' },
      { label: 'Services', href: '#services' },
      { label: 'Installments', href: '#installments' },
      { label: 'FAQ', href: '#faq' },
    ],
    langSwitchLabel: 'عربي',
    langSwitchHref: '/',
    bookLabel: 'Book',
  },
  hero: {
    titleLines: [
      { text: 'Your', accent: 'smile', accentFirst: false },
      { text: 'deserves the right plan —' },
      { text: 'from the very first visit' },
    ],
    lead: "I'm Dr. Mahmoud Ashour. I examine first, explain your case plainly, and then we choose the treatment that fits you — together.",
    bookWhatsApp: 'Book on WhatsApp',
    callUs: 'Call us',
    installmentsPill: 'Installments available',
    doctorName: 'Dr. Mahmoud Ashour',
    doctorRole: 'Dentist — Oral Surgery & Cosmetic Dentistry',
    doctorPlace: 'DentStation — Port Said',
    doctorAlt: 'Dr. Mahmoud Ashour, dentist, seated in navy scrubs with a calm smile',
  },
  partners: {
    label: 'Installments accepted with',
    items: [
      { name: 'valU', src: '/images/partners/valu.svg', width: 73, height: 16, optical: 0.9 },
      { name: 'Souhoola', src: '/images/partners/souhoola.svg', width: 252, height: 48, optical: 0.85 },
      { name: 'Forsa', src: '/images/partners/forsa.webp', width: 166, height: 63, optical: 1.15 },
      { name: 'seven', src: '/images/partners/seven.webp', width: 132, height: 59, optical: 1.2 },
      { name: 'Contact', src: '/images/partners/contact.webp', width: 973, height: 264, optical: 0.95 },
      { name: 'halan', src: '/images/partners/halan.svg', width: 2620, height: 792, optical: 1 },
      { name: 'Aman', src: '/images/partners/aman.webp', width: 381, height: 342, optical: 1.55, financingSrc: '/images/partners/aman-mono.webp' },
    ],
  },
  doctor: {
    label: 'The Doctor',
    count: '(01)',
    headingSr: 'About Dr. Mahmoud Ashour',
    signatureCaption: 'Dr. Mahmoud Ashour — Dentist',
    cta: 'Watch him explain ↓',
    words: [
      { text: "I'm" }, { text: 'Dr.' }, { text: 'Mahmoud' }, { text: 'Ashour,' },
      { text: 'a' }, { text: 'dentist' }, { text: 'in' }, { text: 'Port' }, { text: 'Said.' },
      { text: 'My' }, { text: 'job' }, { text: 'is' }, { text: 'to' }, { text: 'catch' }, { text: 'problems' },
      { text: 'early,', isAccent: true },
      { text: 'explain' }, { text: 'them' }, { text: 'plainly,' }, { text: 'and' }, { text: 'treat' },
      { text: 'them' }, { text: 'the' }, { text: 'simplest' }, { text: 'way' }, { text: 'that' }, { text: 'works' }, { text: 'for' }, { text: 'you' }, { text: '—' },
      { text: 'because' }, { text: 'what' }, { text: 'you' }, { text: 'skip' }, { text: 'at' }, { text: 'a' },
      { text: 'check-up' }, { text: 'today,' },
      { text: 'you pay for many times over tomorrow', isMark: true }, { text: '.' },
    ],
    facts: [
      { icon: 'map-pin', title: 'In Port Said', subtitle: 'Al-Thalathini St., next to Al-Tawfiqi Mosque' },
      { icon: 'check', title: 'Installments available', subtitle: 'With 7 providers' },
      { icon: 'clock', title: 'Exam decides the plan', subtitle: 'No treatment before diagnosis' },
    ],
  },
  reels: {
    label: 'Watch the Doctor',
    count: '(02)',
    heading: 'Explaining',
    headingAccent: 'before',
    lead: 'Short videos from our page answering the questions we hear most.',
    items: [
      {
        id: 'DfAnSQzorMP',
        title: 'Has dental care gotten pricey? I have a solution',
        duration: '0:48',
        poster: '/images/reels/DfAnSQzorMP.webp',
        alt: 'Dr. Mahmoud Ashour standing in his clinic holding a tablet',
        instagramUrl: 'https://www.instagram.com/reel/DfAnSQzorMP/',
      },
      {
        id: 'Db6fyt6FLbt',
        title: "Veneers aren't just cosmetic",
        duration: '1:05',
        poster: '/images/reels/Db6fyt6FLbt.webp',
        alt: 'Dr. Mahmoud Ashour seated in his clinic explaining',
        instagramUrl: 'https://www.instagram.com/reel/Db6fyt6FLbt/',
      },
      {
        id: 'DeSGoJoCIKQ',
        title: "Extraction isn't always the answer",
        duration: '1:00',
        poster: '/images/reels/DeSGoJoCIKQ.webp',
        alt: 'Dr. Mahmoud Ashour seated in his clinic explaining',
        instagramUrl: 'https://www.instagram.com/reel/DeSGoJoCIKQ/',
      },
      {
        id: 'DVrbSxRje0v',
        title: "Most people wait for pain… don't wait",
        duration: '0:42',
        poster: '/images/reels/DVrbSxRje0v.webp',
        alt: 'Dr. Mahmoud Ashour seated in navy scrubs against a white background',
        instagramUrl: 'https://www.instagram.com/reel/DVrbSxRje0v/',
      },
    ],
    followLabel: 'Follow the doctor',
    watchOnInstagram: 'Watch on Instagram',
    dialogClose: 'Close',
    dialogNote: 'Video in Egyptian Arabic.',
  },
  services: {
    label: 'Services',
    count: '(03)',
    heading: 'What we do at the',
    headingAccent: 'clinic',
    lead: 'Every treatment begins with an exam. The exam is what decides what fits your case.',
    items: [
      {
        id: '0',
        number: '01',
        name: 'Dental Implants',
        body: 'A fixed replacement for a missing tooth: an implant in the bone with a natural-looking crown on top. An exam and X-ray decide whether it suits you.',
        photo: '/images/services/01-implants.webp',
        photoFocus: '55% 50%',
        alt: "Doctor's hands explaining an implant model with a crown to a patient",
        askText: 'Ask about Dental Implants on WhatsApp',
        featured: true,
      },
      {
        id: '1',
        number: '02',
        name: 'Veneers',
        body: "Thin shells on the front of the teeth that correct colour, shape and gaps — and not only cosmetic: sometimes they're part of fixing a bite problem.",
        photo: '/images/services/02-veneers.webp',
        photoFocus: '45% 45%',
        alt: 'Matching tooth shade with a shade guide before veneers',
        askText: 'Ask about Veneers on WhatsApp',
        featured: true,
      },
      {
        id: '2',
        number: '03',
        name: 'Scaling & Polishing',
        body: 'Tartar — not cleaning — is what causes gum inflammation and gaps. One session every 6 months is enough for most people.',
        photo: '/images/services/03-scaling.webp',
        photoFocus: '45% 45%',
        alt: 'Scaling session for a patient seated in the dental chair',
        askText: 'Ask about Scaling & Polishing on WhatsApp',
        featured: true,
      },
      {
        id: '3',
        number: '04',
        name: "Children's Orthodontics",
        body: 'Checking jaw and teeth growth early makes treatment easier later.',
        photo: '/images/services/04-kids-ortho.webp',
        photoFocus: '55% 50%',
        alt: 'Young girl smiling in the dental chair beside her mother as the doctor shows a teeth model',
        askText: "Ask about Children's Orthodontics on WhatsApp",
        featured: true,
      },
      {
        id: '4',
        number: '05',
        name: 'Fillings & Crowns',
        body: 'Tooth-coloured fillings, root canal treatment and crowns. If fillings keep breaking, we look for the cause — like grinding at night.',
        photo: '/images/services/05-fillings-crowns.webp',
        photoFocus: '50% 55%',
        alt: "Ceramic crown in the doctor's hand facing a model of the patient's teeth",
        askText: 'Ask about Fillings & Crowns on WhatsApp',
      },
      {
        id: '5',
        number: '06',
        name: 'Extractions & Oral Surgery',
        body: "Extraction isn't always the best answer. When it's needed, it's done with care.",
        photo: '/images/services/06-surgery.webp',
        photoFocus: '50% 55%',
        alt: 'Preparation of sterile instruments before an extraction procedure',
        askText: 'Ask about Extractions & Oral Surgery on WhatsApp',
      },
      {
        id: '6',
        number: '07',
        name: 'Check-up',
        body: 'The first step for any treatment: an exam, a diagnosis and a clear plan — you know everything before you start.',
        photo: '/images/services/07-checkup.webp',
        photoFocus: '50% 45%',
        alt: 'Doctor explaining a panoramic X-ray to a patient',
        askText: 'Ask about Check-up on WhatsApp',
      },
    ],
    moreLabel: 'Other services',
  },
  installments: {
    label: 'Installments',
    count: '(04)',
    headingPre: 'Treat your teeth today… ',
    headingRing: 'in installments',
    lead: 'We accept installments with multiple providers. Ask us on WhatsApp about the plans available for your case.',
    doctorAlt: 'Dr. Mahmoud Ashour smiling and explaining',
    steps: [
      { number: 1, title: 'Exam and clear plan', desc: 'Know what your case needs before anything else.' },
      { number: 2, title: 'Pick the provider that suits you', desc: 'From the companies we partner with.' },
      { number: 3, title: 'Start treatment and pay monthly', desc: 'According to the provider plan.' },
    ],
    cta: 'Ask about installments on WhatsApp',
    note: 'Plans and terms depend on each provider.',
  },
  beforeAfter: {
    label: 'Before & After',
    count: '(05)',
    headingPre: 'Cases from the',
    headingAccent: 'clinic',
    lead: 'Real photos of clinic patients, shared with their consent. Every case has a different plan, and results vary from case to case.',
    beforePill: 'Before',
    afterPill: 'After',
    rangeAria: 'Slide to compare before and after',
    valueTemplate: '{n}% Before',
    cases: [
      {
        id: '1',
        tabLabel: 'Case 1',
        thumbSrc: '/images/before-after/1-after-thumb.webp',
        beforeSrc: '/images/before-after/1-before.webp',
        afterSrc: '/images/before-after/1-after.webp',
        beforeAlt: 'Case 1 before treatment: close-up view of teeth',
        afterAlt: 'Case 1 after treatment',
      },
      {
        id: '2',
        tabLabel: 'Case 2',
        thumbSrc: '/images/before-after/2-after-thumb.webp',
        beforeSrc: '/images/before-after/2-before.webp',
        afterSrc: '/images/before-after/2-after.webp',
        beforeAlt: 'Case 2 before treatment: close-up view of teeth',
        afterAlt: 'Case 2 after treatment',
      },
      {
        id: '3',
        tabLabel: 'Case 3',
        thumbSrc: '/images/before-after/3-after-thumb.webp',
        beforeSrc: '/images/before-after/3-before.webp',
        afterSrc: '/images/before-after/3-after.webp',
        beforeAlt: 'Case 3 before treatment: close-up view of teeth',
        afterAlt: 'Case 3 after treatment',
      },
      {
        id: '4',
        tabLabel: 'Case 4',
        thumbSrc: '/images/before-after/4-after-thumb.webp',
        beforeSrc: '/images/before-after/4-before.webp',
        afterSrc: '/images/before-after/4-after.webp',
        beforeAlt: 'Case 4 before treatment: close-up view of teeth',
        afterAlt: 'Case 4 after treatment',
      },
    ],
    cta: 'Want to know what fits your case? Book a check-up',
  },
  faq: {
    label: 'FAQ',
    count: '(06)',
    headingPre: 'Questions we get',
    headingAccent: 'often',
    moreLabel: 'Question not here? Message us on WhatsApp',
    items: [
      {
        question: 'How often should I get a dental check-up?',
        answer: 'Every 6 months for most people. Regular check-ups catch decay before it hurts, when treatment is simpler and costs less.',
      },
      {
        question: 'Does scaling widen the gaps between teeth?',
        answer: 'No. Built-up tartar inflames the gums and wears away the bone around the tooth; the gaps show once the tartar is removed. Cleaning stops the problem.',
      },
      {
        question: 'I brush every day — do I still need scaling?',
        answer: "Brushing matters, but it doesn't remove hardened tartar. If your gums bleed or you notice bad breath, get a check-up.",
      },
      {
        question: 'My tooth hurts — does it have to come out?',
        answer: "Not always. Many teeth can be saved with a filling or root canal treatment. An exam and X-ray decide.",
      },
      {
        question: 'Who are veneers for?',
        answer: "For colour, shape and gap problems, and sometimes as part of fixing a bite issue. Not every case suits them; the exam decides.",
      },
      {
        question: 'Can I pay in installments?',
        answer: 'Yes. We accept valU, Souhoola, Forsa, seven, Contact, halan and Aman. Plans depend on each provider — ask us on WhatsApp.',
      },
      {
        question: 'How much is a check-up?',
        answer: "Message us on WhatsApp and we'll send you the details.",
      },
      {
        question: 'What if I have sudden pain?',
        answer: "Message us on WhatsApp during clinic hours and we'll try to give you the earliest available appointment.",
      },
    ],
  },
  visit: {
    label: 'Visit Us',
    count: '(07)',
    headingPre: 'Message me on WhatsApp… and we start with a',
    headingAccent: 'check-up',
    tagline: 'Your smile matters to us',
    bookCta: 'Book on WhatsApp',
    callCta: 'Call us',
    addressTitle: 'Address',
    addressText: 'Al-Thalathini St., next to Al-Tawfiqi Mosque — Port Said',
    callTitle: 'Call',
    hoursTitle: 'Hours',
    hoursText: 'Sat – Thu: 4 pm – 10 pm · Fri closed',
    hoursBadge: 'Provisional hours — call to confirm',
    hoursNote: 'Advance booking recommended',
    whatsappTitle: 'WhatsApp',
    emailTitle: 'Email',
    emailText: 'dentstationclinic@gmail.com',
    mapAddress: 'Al-Thalathini St., next to Al-Tawfiqi Mosque — Port Said',
    openMap: 'Open map',
    landmarks: "How to reach us: next to Al-Tawfiqi Mosque, near Farawla Juice and Robin Men's Wear.",
  },
  footer: {
    tagline: 'Your smile matters to us',
    clinicHeading: 'Clinic',
    followHeading: 'Follow',
    copyright: '© 2026 DentStation — Dr. Mahmoud Ashour',
    trademarks: 'Installment provider names and logos belong to their owners.',
    backToTop: 'Back to top ↑',
    madeBy: 'made by dartech',
    madeByUrl: 'https://dartecheg.com',
  },
  stickyBooking: {
    whatsapp: 'Book on WhatsApp',
    call: 'Call',
  },
};
