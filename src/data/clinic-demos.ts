import type { ClinicIdentity, ClinicImage, ClinicPageContent, ClinicReviewSection } from './content';

export type ClinicLocale = 'ar' | 'en';

type ClinicService = {
  title: string;
  description: string;
  photo?: { src: string; alt: string; illustrative?: boolean };
};

type ClinicProfile = {
  name: string;
  doctor: string;
  area: string;
  headline: [string, string];
  intro: string;
  about: string;
  specialty: string;
  landmark: string;
  address: string;
  hours: string;
  bookingMessage: string;
  services: ClinicService[];
  reviews?: ClinicReviewSection;
  sections?: Pick<ClinicPageContent, 'partners' | 'reels' | 'installments' | 'beforeAfter'>;
};

export type ClinicDemo = {
  slug: string;
  phone: `+${number}`;
  phoneDisplay: string;
  mapQuery: string;
  mapPlaceId: string;
  facebook?: string;
  compact?: boolean;
  logo: ClinicImage;
  heroImage?: ClinicIdentity['heroImage'];
  profiles: Record<ClinicLocale, ClinicProfile>;
};

const reviewSource = 'https://dakatramisr.com/en/dr/karim-radwan-6th-of-october';
const servicePhotos = {
  checkup: '/images/clinic-demos/32-checkup.webp',
  cosmetic: '/images/clinic-demos/32-cosmetic.webp',
  implants: '/images/clinic-demos/32-implants.webp',
};

export const clinicDemos: ClinicDemo[] = [
  {
    slug: 'demo-dn-0013',
    phone: '+201012340916',
    phoneDisplay: '010 1234 0916',
    mapQuery: '32 Dental Clinic - Dr. Karim Radwan, 6th of October City',
    mapPlaceId: 'ChIJ4cj9zuRWWBQRzj62AQBEHUk',
    facebook: 'https://www.facebook.com/karimradwan32/',
    compact: true,
    logo: { src: '/images/clinic-demos/32-dental-clinic-logo.webp', width: 720, height: 720 },
    profiles: {
      ar: {
        name: '32 Dental Clinic',
        doctor: 'د. كريم رضوان',
        area: 'مدينة 6 أكتوبر',
        headline: ['رعاية لأسنانك', 'من أول زيارة.'],
        intro: 'عيادة د. كريم رضوان في 6 أكتوبر. للكشف، وتجميل الأسنان، والزراعة. تواصل مع العيادة لاختيار الميعاد المناسب ليك.',
        about: 'في العيادة، تقدر تبدأ بكشف مع د. كريم رضوان وتسأل عن اختيارات تجميل الأسنان أو الزراعة حسب حالتك.',
        specialty: 'طب وتجميل الأسنان',
        landmark: 'الحي الأول، أمام فاميلي مول',
        address: 'شارع السنترال، الحي الأول، المجاورة الثانية، عمارة 393، الدور الثالث، أمام فاميلي مول، 6 أكتوبر.',
        hours: 'السبت إلى الخميس، من 4 عصرًا إلى 10 مساءً.',
        bookingMessage: 'السلام عليكم، حابب أطلب موعد كشف في 32 Dental Clinic مع د. كريم رضوان. ممكن أعرف المواعيد المتاحة؟',
        services: [
          {
            title: 'الكشف وطب الأسنان العام',
            description: 'ابدأ بكشف لمناقشة اللي مضايقك ومعرفة الخطوة المناسبة لحالتك.',
            photo: { src: servicePhotos.checkup, alt: 'مرآة كشف وأدوات أسنان على صينية', illustrative: true },
          },
          {
            title: 'تجميل الأسنان',
            description: 'ناقش مع الدكتور اختيارات تحسين شكل ولون الأسنان بما يناسب ابتسامتك.',
            photo: { src: servicePhotos.cosmetic, alt: 'درجات لون لاختيار الخزف المستخدم في تجميل الأسنان', illustrative: true },
          },
          {
            title: 'زراعة الأسنان',
            description: 'اسأل عن خيارات تعويض الأسنان المفقودة، وإيه اللي بيتحدد بعد الكشف.',
            photo: { src: servicePhotos.implants, alt: 'زرعة أسنان تعليمية وتاج خزفي', illustrative: true },
          },
        ],
        reviews: {
          heading: 'آراء المرضى',
          source: { label: 'دكاترة مصر، نقلًا عن فيسبوك', url: reviewSource },
          googleLabel: 'شوف تقييمات العيادة على جوجل',
          items: [
            { quote: 'الإلتزام بالمواعيد و احترام الوقت و توضيح كل حاجه بشكل سهل و بسيط', date: '2026-03-03', dateLabel: 'مارس 2026' },
            { quote: 'الاخلاق والاحترام والامانة', date: '2022-01-03', dateLabel: 'يناير 2022' },
          ],
        },
      },
      en: {
        name: '32 Dental Clinic',
        doctor: 'Dr. Karim Radwan',
        area: '6th of October City',
        headline: ['Care for your teeth', 'from the first visit.'],
        intro: 'Visit Dr. Karim Radwan in 6th of October City for check-ups, cosmetic dentistry and implants. Contact the clinic to find a time that works for you.',
        about: 'At 32 Dental Clinic, you can start with a check-up and ask Dr. Karim Radwan about cosmetic dentistry or implant options for your needs.',
        specialty: 'General and cosmetic dentistry',
        landmark: 'First District, opposite Family Mall',
        address: 'El Central Street, 1st District, 2nd Neighbourhood, Building 393, 3rd floor, opposite Family Mall, 6th of October City.',
        hours: 'Saturday to Thursday, 4 pm to 10 pm.',
        bookingMessage: 'Hello, I would like to request a check-up with Dr. Karim Radwan at 32 Dental Clinic. What times are available?',
        services: [
          {
            title: 'Check-ups and general dentistry',
            description: 'Start with a check-up to discuss your concerns and find the right next step.',
            photo: { src: servicePhotos.checkup, alt: 'Dental examination mirror and instruments on a tray', illustrative: true },
          },
          {
            title: 'Cosmetic dentistry',
            description: 'Ask about options for the colour and shape of your teeth that suit your smile.',
            photo: { src: servicePhotos.cosmetic, alt: 'A shade guide for choosing dental ceramic colours', illustrative: true },
          },
          {
            title: 'Dental implants',
            description: 'Discuss options for replacing missing teeth and what the examination can determine.',
            photo: { src: servicePhotos.implants, alt: 'A demonstration dental implant and ceramic crown', illustrative: true },
          },
        ],
        reviews: {
          heading: 'Patient reviews',
          source: { label: 'Translated from Facebook reviews cited by Dakatra Misr', url: reviewSource },
          googleLabel: 'See clinic reviews on Google',
          items: [
            { quote: 'They kept to the appointment time and explained everything clearly and simply.', date: '2026-03-03', dateLabel: 'March 2026' },
            { quote: 'Ethical, respectful and honest.', date: '2022-01-03', dateLabel: 'January 2022' },
          ],
        },
      },
    },
  },
];

const clinicDemoCopy = {
  ar: {
    demo: 'معاينة تصميم',
    skip: 'انتقل إلى المحتوى',
    doctor: 'الدكتور',
    faq: 'الأسئلة الشائعة',
    services: 'الخدمات',
    visit: 'العنوان والمواعيد',
    switch: 'English',
    book: 'اطلب موعد على واتساب',
    call: 'اتصل بالعيادة',
    reviews: 'تقييمات العيادة',
    visitHeading: 'زورنا في',
    address: 'عنوان العيادة',
    hours: 'المواعيد المنشورة',
    hoursNote: 'يفضّل تأكيد الميعاد قبل الزيارة.',
    directions: 'افتح الاتجاهات',
    bookingQuestion: 'إزاي أطلب ميعاد كشف؟',
    bookingAnswer: 'ابعت للعيادة على واتساب أو اتصل عشان تعرف المواعيد المتاحة وتأكد الزيارة.',
    locationQuestion: 'العيادة فين؟',
    hoursQuestion: 'إيه مواعيد العيادة؟',
    illustration: 'صورة توضيحية',
    servicesLead: 'افتح الخدمة اللي بتدور عليها، واسأل العيادة لو محتاج تعرف تفاصيل أكتر.',
  },
  en: {
    demo: 'Design preview',
    skip: 'Skip to content',
    doctor: 'The doctor',
    faq: 'FAQ',
    services: 'Services',
    visit: 'Location and hours',
    switch: 'العربية',
    book: 'Request a visit on WhatsApp',
    call: 'Call the clinic',
    reviews: 'Patient reviews',
    visitHeading: 'Visit us in',
    address: 'Clinic address',
    hours: 'Listed opening hours',
    hoursNote: 'Please confirm your appointment before visiting.',
    directions: 'Get directions',
    bookingQuestion: 'How do I request a check-up?',
    bookingAnswer: 'Message the clinic on WhatsApp or call to check available times and confirm your visit.',
    locationQuestion: 'Where is the clinic?',
    hoursQuestion: 'When is the clinic open?',
    illustration: 'Illustrative image',
    servicesLead: 'Open the service you are looking for and contact the clinic for details.',
  },
};

export function getClinicDemoContent(demo: ClinicDemo, locale: ClinicLocale): ClinicPageContent {
  const profile = demo.profiles[locale];
  const copy = clinicDemoCopy[locale];
  const ar = locale === 'ar';
  const title = `${profile.name} | ${profile.doctor}`;
  const links = [
    { label: copy.doctor, href: '#doctor' },
    { label: copy.services, href: '#services' },
    { label: copy.faq, href: '#faq' },
    { label: copy.visit, href: '#visit' },
  ];

  return {
    ...profile.sections,
    compact: demo.compact,
    reviews: profile.reviews,
    lang: locale,
    dir: ar ? 'rtl' : 'ltr',
    clinic: {
      name: profile.name,
      logo: demo.logo,
      heroImage: demo.heroImage ?? { ...demo.logo, contained: true },
      phones: [{ number: demo.phone, label: demo.phoneDisplay }],
      bookingUrl: `https://wa.me/${demo.phone.slice(1)}?text=${encodeURIComponent(profile.bookingMessage)}`,
      mapUrl: `https://www.google.com/maps/dir/?${new URLSearchParams({ api: '1', destination: demo.mapQuery, destination_place_id: demo.mapPlaceId })}`,
      reviewsUrl: `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: demo.mapQuery, query_place_id: demo.mapPlaceId })}`,
      facebook: demo.facebook,
      previewLabel: copy.demo,
    },
    meta: {
      title, description: profile.intro, canonical: '', ogTitle: title, ogDescription: profile.intro,
      ogImage: '', ogImageAlt: '', ogLocale: ar ? 'ar_EG' : 'en_US', ogLocaleAlt: ar ? 'en_US' : 'ar_EG',
    },
    skipLink: copy.skip,
    nav: {
      brandSubtitle: profile.doctor,
      links,
      langSwitchLabel: copy.switch,
      langSwitchHref: `/${demo.slug}/${ar ? 'en/' : ''}`,
      bookLabel: ar ? 'اطلب موعد' : 'Request a visit',
    },
    hero: {
      titleLines: [{ text: profile.headline[0] }, { text: '', accent: profile.headline[1] }],
      lead: profile.intro,
      bookWhatsApp: copy.book,
      callUs: copy.call,
      installmentsPill: copy.reviews,
      featureHref: '#clinic-reviews',
      doctorName: profile.doctor,
      doctorRole: profile.specialty,
      doctorPlace: profile.area,
      doctorAlt: ar ? `شعار ${profile.name}` : `${profile.name} logo`,
    },
    doctor: {
      label: copy.doctor,
      count: '(01)',
      headingSr: profile.doctor,
      signatureCaption: profile.name,
      cta: '',
      words: profile.about.split(' ').map((text) => ({ text })),
      facts: [
        { icon: 'map-pin', title: profile.area, subtitle: profile.landmark },
        { icon: 'clock', title: copy.hours, subtitle: profile.hours },
        { icon: 'check', title: ar ? 'طلبات المواعيد' : 'Appointment requests', subtitle: ar ? 'واتساب أو اتصال' : 'WhatsApp or phone' },
      ],
    },
    services: {
      label: copy.services,
      count: '(02)',
      heading: ar ? 'الخدمات اللي بنقدمها في' : 'Services at',
      headingAccent: ar ? 'العيادة' : 'the clinic',
      lead: copy.servicesLead,
      items: profile.services.map((service, index) => ({
        id: String(index),
        number: String(index + 1).padStart(2, '0'),
        name: service.title,
        body: service.description,
        photo: service.photo?.src,
        photoFocus: '50% 50%',
        photoCaption: service.photo?.illustrative ? copy.illustration : undefined,
        alt: service.photo?.alt ?? '',
        askText: ar ? `اسأل عن ${service.title}` : `Ask about ${service.title}`,
        featured: true,
      })),
      moreLabel: '',
    },
    faq: {
      label: copy.faq, count: '(03)',
      headingPre: ar ? 'أسئلة عن' : 'Questions about', headingAccent: ar ? 'الزيارة' : 'your visit',
      moreLabel: ar ? 'اسأل العيادة على واتساب' : 'Ask the clinic on WhatsApp',
      items: [
        { question: copy.bookingQuestion, answer: copy.bookingAnswer },
        { question: copy.locationQuestion, answer: profile.address },
        { question: copy.hoursQuestion, answer: `${profile.hours} ${copy.hoursNote}` },
      ],
    },
    visit: {
      label: copy.visit, count: '(04)',
      headingPre: copy.visitHeading, headingAccent: profile.area, tagline: `${profile.doctor} — ${profile.specialty}`,
      bookCta: copy.book, callCta: copy.call, addressTitle: copy.address, addressText: profile.address,
      callTitle: copy.call, hoursTitle: copy.hours, hoursText: profile.hours, hoursBadge: '',
      hoursNote: copy.hoursNote, whatsappTitle: 'WhatsApp', emailTitle: '', emailText: '',
      mapAddress: profile.name, openMap: copy.directions, landmarks: profile.landmark,
    },
    footer: {
      tagline: profile.area,
      clinicHeading: ar ? 'العيادة' : 'The clinic',
      followHeading: ar ? 'تابع العيادة' : 'Follow the clinic',
      copyright: `© ${profile.name}`,
      trademarks: '',
      backToTop: ar ? 'أعلى الصفحة' : 'Back to top',
      madeBy: 'DarTech', madeByUrl: 'https://dartecheg.com', links,
    },
    stickyBooking: { whatsapp: copy.book, call: copy.call },
  };
}

