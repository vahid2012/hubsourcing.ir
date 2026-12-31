export const SITE = {
  name: 'HubSourcing',
  url: 'https://hubsourcing.ir',
  sameAs: ['https://instagram.com/Iran.sourcing.hub'],
  email: 'sanat.abr@gmail.com',
  telephone: '+989143403431',
  office: '+984433465524',
  owner: 'وحید قلی پور',
  ownerRole: 'عضو اتاق بازرگانی ارومیه، استان آذربایجان غربی',
  address: 'ایران، استان آذربایجان غربی، ارومیه، خیابان آزادگان، خیابان تیلا',
  hours: 'شنبه تا چهارشنبه ۹ تا ۱۷، پنجشنبه ۹ تا ۱۳',
  whatsapp: 'https://wa.me/989143403431',
  whatsappUrl: 'https://wa.me/989143403431',
  instagram: '@Iran.sourcing.hub',
  instagramUrl: 'https://instagram.com/Iran.sourcing.hub',
  officePhone: '04433465524',
  mobilePhone: '09143403431',
};

export interface NavItem {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href: string;
  children: NavItem[];
}

// ==========================================
// MAIN INTERNATIONAL NAVIGATION
// ==========================================

export const NAV_LINKS: NavItem[] = [
  { label: 'خانه', href: '/' },
  { label: 'راهکارهای تأمین', href: '/sourcing/' },
  { label: 'خریداران و فرصت‌های خرید', href: '/buyers/' },
  { label: 'بازار خرید و فروش عمده', href: '/marketplace/' },
  { label: 'بازار ایران', href: '/iran-market/' },
  { label: 'توسعه بازار شرکت‌ها', href: '/business-development/' },
  { label: 'دانش تجاری', href: '/blog/' },
  { label: 'درباره ما', href: '/about/' },
  { label: 'تماس با ما', href: '/contact/' },
];

// منوهای کشویی
export const IRAN_MARKET_LINKS: NavItem[] = [
  { label: 'همه محصولات بازار ایران', href: '/iran-market/' },
  { label: 'خرید و فروش خودرو منطقه آزاد ماکو در ارومیه', href: '/iran-market/maku-free-zone-cars-urmia/' },
  { label: 'قرص فیتو اصل', href: '/iran-market/products/phyto-original/' },
  { label: 'محصولات بایوکسین ترکیه', href: '/iran-market/products/bioxin-products/' },
  { label: 'پشم گوسفندی', href: '/iran-market/products/sheep-wool/' },
  { label: 'سیب خشک', href: '/iran-market/products/dried-apples/' },
  { label: 'پی‌سی‌پیت گلخانه‌ای', href: '/iran-market/products/pc-peat/' },
  { label: 'کوکوپیت', href: '/iran-market/products/cocopeat/' },
  { label: 'ضایعات توتون', href: '/iran-market/products/tobacco-waste/' },
  { label: 'تأمین محصولات هتلی', href: '/iran-market/products/hotel-supplies/' },
  { label: 'تأمین گازوئیل صادراتی', href: '/iran-market/products/diesel-export/' },
];

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'بازار ایران',
    href: '/iran-market/',
    children: IRAN_MARKET_LINKS,
  },
];

// ==========================================
// BUSINESS DEVELOPMENT
// ==========================================

export const BUSINESS_DEVELOPMENT_LINKS: NavItem[] = [
  {
    label: 'خدمات توسعه بازار شرکت‌ها',
    href: '/business-development/',
  },
];

// ==========================================
// BUYERS DIRECTORY
// ==========================================

export interface BuyerItem {
  slug: string;
  title: string;
  h1: string;
  shortDesc: string;
  icon: string;
  href: string;
}

export const BUYERS: BuyerItem[] = [
  {
    slug: 'apple',
    title: 'خریدار سیب',
    h1: 'خریدار سیب هستیم',
    shortDesc: 'خرید عمده سیب قرمز و زرد از باغات آذربایجان غربی',
    icon: 'Apple',
    href: '/buyers/apple/',
  },
  {
    slug: 'pistachio',
    title: 'خریدار پسته',
    h1: 'خریدار پسته هستیم',
    shortDesc: 'خرید عمده پسته اکبری و احمدآقایی برای صادرات',
    icon: 'Leaf',
    href: '/buyers/pistachio/',
  },
  {
    slug: 'denbalan',
    title: 'خریدار دنبالان',
    h1: 'خریدار دنبالان هستیم',
    shortDesc: 'خرید عمده دنبالان با قیمت توافقی از تولیدکنندگان',
    icon: 'Sprout',
    href: '/buyers/denbalan/',
  },
  {
    slug: 'iron-ingot',
    title: 'خریدار شمش آهن',
    h1: 'خریدار شمش آهن هستیم',
    shortDesc: 'خرید شمش فولادی ۱۲۰، ۱۲۵ و ۱۵۰ از کارخانه',
    icon: 'Factory',
    href: '/buyers/iron-ingot/',
  },
  {
    slug: 'tobacco-waste',
    title: 'خریدار خاک توتون و ضایعات توتون',
    h1: 'خریدار خاک توتون و ضایعات توتون هستیم',
    shortDesc: 'خرید ضایعات توتون با رعایت الزامات قانونی HS 2401.30',
    icon: 'AlertTriangle',
    href: '/buyers/tobacco-waste/',
  },
  {
    slug: 'saffron',
    title: 'خریدار زعفران',
    h1: 'خریدار زعفران هستیم',
    shortDesc: 'خرید عمده زعفران نگین و سرگل مستقیم از کشاورز',
    icon: 'Flower2',
    href: '/buyers/saffron/',
  },
  {
    slug: 'handicrafts',
    title: 'خریدار صنایع دستی',
    h1: 'خریدار صنایع دستی هستیم',
    shortDesc: 'خرید عمده صنایع دستی ایرانی شامل پته کرمان و میناکاری',
    icon: 'Palette',
    href: '/buyers/handicrafts/',
  },
  {
    slug: 'stone',
    title: 'خریدار سنگ ساختمانی',
    h1: 'خریدار سنگ هستیم',
    shortDesc: 'خرید کوپ و لاشه سنگ تزئینی مستقیم از معدن',
    icon: 'Mountain',
    href: '/buyers/stone/',
  },
  {
    slug: 'dried-fruits',
    title: 'خریدار خشکبار',
    h1: 'خریدار خشکبار هستیم',
    shortDesc: 'خرید عمده خشکبار و مغزها شامل پسته، بادام و گردو',
    icon: 'Cherry',
    href: '/buyers/dried-fruits/',
  },
  {
    slug: 'dates',
    title: 'خریدار خرما',
    h1: 'خریدار خرما هستیم',
    shortDesc: 'خرید عمده خرما مضافتی و پیارم برای صادرات',
    icon: 'CircleDot',
    href: '/buyers/dates/',
  },
  {
    slug: 'grease',
    title: 'خریدار گریس صنعتی',
    h1: 'خریدار گریس هستیم',
    shortDesc: 'خرید عمده گریس لیتیوم و کلسیم صنعتی',
    icon: 'Droplets',
    href: '/buyers/grease/',
  },
  {
    slug: 'dried-fruit',
    title: 'خریدار میوه خشک',
    h1: 'خریدار میوه خشک هستیم',
    shortDesc: 'خرید عمده میوه خشک صادراتی شامل سیب خشک و هلو خشک',
    icon: 'Sun',
    href: '/buyers/dried-fruit/',
  },
];

// ==========================================
// SOURCING DIRECTORY
// ==========================================

export interface SourcingItem {
  slug: string;
  title: string;
  h1: string;
  shortDesc: string;
  icon: string;
  href: string;
}

export const SOURCING: SourcingItem[] = [
  {
    slug: 'iranian-manufacturers-directory',
    title: 'دایرکتوری تولیدکنندگان ایرانی',
    h1: 'دایرکتوری تولیدکنندگان ایرانی',
    shortDesc: 'فهرست جامع تولیدکنندگان ایرانی برای ارتباط مستقیم و صادرات',
    icon: 'BookOpen',
    href: '/sourcing/iranian-manufacturers-directory/',
  },
  {
    slug: 'find-manufacturer-for-export',
    title: 'پیدا کردن تولیدکننده برای صادرات',
    h1: 'پیدا کردن تولیدکننده برای صادرات',
    shortDesc: 'راهنمای گام‌به‌گام پیدا کردن تولیدکننده مناسب برای صادرات',
    icon: 'Search',
    href: '/sourcing/find-manufacturer-for-export/',
  },
  {
    slug: 'manufacturer-buyer-platform',
    title: 'پلتفرم ارتباط تولیدکننده و خریدار',
    h1: 'پلتفرم ارتباط تولیدکننده و خریدار',
    shortDesc: 'پلتفرم B2B ایران برای ارتباط مستقیم تولیدکننده و خریدار',
    icon: 'Network',
    href: '/sourcing/manufacturer-buyer-platform/',
  },
  {
    slug: 'register-manufacturer-and-product',
    title: 'ثبت نام تولیدکننده و ثبت محصول',
    h1: 'ثبت نام تولیدکننده و ثبت محصول برای فروش عمده',
    shortDesc: 'ثبت پروفایل تولیدکننده و محصول برای فروش عمده و صادرات',
    icon: 'FilePlus',
    href: '/sourcing/register-manufacturer-and-product/',
  },
  {
    slug: 'find-supplier-for-import',
    title: 'پیدا کردن تامین‌کننده برای واردات',
    h1: 'پیدا کردن تامین کننده برای واردات',
    shortDesc: 'منبع‌یابی کالا از ایران بدون واسطه با بررسی Incoterms',
    icon: 'Ship',
    href: '/sourcing/find-supplier-for-import/',
  },
  {
    slug: 'direct-factory-contact',
    title: 'ارتباط مستقیم با کارخانه ایرانی',
    h1: 'ارتباط مستقیم با تولیدکننده ایرانی',
    shortDesc: 'تماس مستقیم با تولیدکننده ایرانی و حذف واسطه در تجارت',
    icon: 'PhoneCall',
    href: '/sourcing/direct-factory-contact/',
  },
  {
    slug: 'bulk-supplier-iran',
    title: 'تامین‌کننده عمده کالا در ایران',
    h1: 'تامین کننده عمده کالا در ایران',
    shortDesc: 'پیدا کردن تولیدکننده برای عمده‌فروشی با MOQ و کنترل کیفیت',
    icon: 'Package',
    href: '/sourcing/bulk-supplier-iran/',
  },
  {
    slug: 'export-import-broker',
    title: 'سایت واسطه صادرات و واردات',
    h1: 'سایت واسطه صادرات و واردات',
    shortDesc: 'کارگزار صادرات و واردات با مدل کمیسیون و حفظ حقوق طرفین',
    icon: 'Handshake',
    href: '/sourcing/export-import-broker/',
  },
  {
    slug: 'find-foreign-buyer-iraq',
    title: 'پیدا کردن خریدار خارجی',
    h1: 'پیدا کردن خریدار خارجی برای تولیدکننده',
    shortDesc: 'جذب خریدار عراقی و پیدا کردن تولیدکننده برای صادرات به عراق',
    icon: 'Globe',
    href: '/sourcing/find-foreign-buyer-iraq/',
  },
  {
    slug: 'sourcing-for-online-shops',
    title: 'منبع‌یابی برای فروشگاه‌های اینترنتی',
    h1: 'منبع‌یابی برای فروشگاه‌های اینترنتی',
    shortDesc: 'تامین کالا برای فروشگاه اینترنتی و عمده‌فروشی آنلاین',
    icon: 'ShoppingCart',
    href: '/sourcing/sourcing-for-online-shops/',
  },
  {
    slug: 'industrial-suppliers-iran',
    title: 'تامین‌کنندگان صنعتی ایران',
    h1: 'پلتفرم تامین کنندگان صنعتی ایران',
    shortDesc: 'منبع‌یابی قطعات صنعتی و تامین‌کنندگان صنعتی ایران',
    icon: 'Settings',
    href: '/sourcing/industrial-suppliers-iran/',
  },
  {
    slug: 'price-inquiry-iranian-manufacturer',
    title: 'استعلام قیمت از تولیدکننده',
    h1: 'استعلام قیمت از تولیدکننده ایرانی',
    shortDesc: 'دریافت قیمت عمده از کارخانه و مقایسه استعلام‌های صادراتی',
    icon: 'Calculator',
    href: '/sourcing/price-inquiry-iranian-manufacturer/',
  },
];

// ==========================================
// BLOG AND KNOWLEDGE CENTER
// ==========================================

export interface BlogPost {
  slug: string;
  title: string;
  h1: string;
  shortDesc: string;
  datePublished: string;
  dateDisplay: string;
  href: string;
  category?: string;
  readTime?: string;
  keyword?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'find-manufacturer-for-export-checklist',
    title: 'چک‌لیست پیدا کردن تولیدکننده برای صادرات',
    h1: 'چک‌لیست کامل پیدا کردن تولیدکننده برای صادرات',
    shortDesc: 'چک‌لیست گام‌به‌گام برای پیدا کردن تولیدکننده قابل‌اعتماد برای صادرات',
    datePublished: '2025-10-15',
    dateDisplay: '۱۵ مهر ۱۴۰۴',
    href: '/blog/find-manufacturer-for-export-checklist/',
    category: 'صادرات و منبع‌یابی', readTime: '۸ دقیقه', keyword: 'پیدا کردن تولیدکننده برای صادرات',
  },
  {
    slug: 'register-manufacturer-profile-guide',
    title: 'راهنمای ثبت پروفایل تولیدکننده',
    h1: 'راهنمای ثبت پروفایل تولیدکننده در پلتفرم منبع‌یابی',
    shortDesc: 'آموزش کامل ثبت‌نام تولیدکننده و ثبت محصول برای فروش عمده و صادرات',
    datePublished: '2025-10-20',
    dateDisplay: '۲۰ مهر ۱۴۰۴',
    href: '/blog/register-manufacturer-profile-guide/',
    category: 'صادرات و منبع‌یابی', readTime: '۷ دقیقه', keyword: 'ثبت نام تولیدکننده',
  },
  {
    slug: 'diesel-export-price-quality-guide',
    title: 'قیمت گازوئیل صادراتی و مشخصات فنی آن',
    h1: 'قیمت گازوئیل صادراتی چگونه تعیین می‌شود؟ راهنمای خرید عمده و بررسی کیفیت',
    shortDesc: 'عوامل مؤثر بر قیمت گازوئیل، مشخصات گوگرد و چگالی، گواهی آنالیز، شرایط تحویل و نکات حقوقی خرید عمده.',
    datePublished: '2026-12-31', dateDisplay: '۱۰ دی ۱۴۰۵',
    href: '/blog/diesel-export-price-quality-guide/',
    category: 'فرآورده‌های نفتی', readTime: '۹ دقیقه', keyword: 'قیمت گازوئیل صادراتی',
  },
  {
    slug: 'bitumen-6070-export-guide',
    title: 'قیر ۶۰/۷۰ چیست؟ مشخصات، بسته‌بندی و صادرات',
    h1: 'قیر ۶۰/۷۰ چیست و چگونه برای خرید عمده و صادرات آن استعلام بگیریم؟',
    shortDesc: 'راهنمای گریدهای قیر، آزمون‌های کنترل کیفیت، بسته‌بندی بشکه و جامبوبگ، اسناد و محاسبه قیمت صادراتی.',
    datePublished: '2026-12-31', dateDisplay: '۱۰ دی ۱۴۰۵',
    href: '/blog/bitumen-6070-export-guide/',
    category: 'فرآورده‌های نفتی', readTime: '۱۰ دقیقه', keyword: 'قیر ۶۰/۷۰ صادراتی',
  },
  {
    slug: 'commercial-card-issuance-guide',
    title: 'شرایط دریافت کارت بازرگانی',
    h1: 'شرایط دریافت کارت بازرگانی در ایران؛ مدارک، مراحل و نکات مهم',
    shortDesc: 'راهنمای متقاضیان حقیقی و حقوقی درباره پیش‌نیازها، ثبت درخواست، آموزش، اعتبار و تمدید کارت بازرگانی.',
    datePublished: '2026-12-31', dateDisplay: '۱۰ دی ۱۴۰۵',
    href: '/blog/commercial-card-issuance-guide/',
    category: 'قوانین و مجوزهای تجارت', readTime: '۱۱ دقیقه', keyword: 'شرایط دریافت کارت بازرگانی',
  },
  {
    slug: 'customs-broker-exam-guide',
    title: 'آزمون کارگزار گمرکی؛ شرایط و منابع مطالعه',
    h1: 'آزمون کارگزار گمرکی چیست؟ شرایط شرکت، مواد امتحانی و مسیر دریافت پروانه',
    shortDesc: 'آشنایی با شرایط قانونی داوطلبان، مواد آزمون، برنامه مطالعه و مراحل پس از قبولی در آزمون کارگزاری گمرک.',
    datePublished: '2026-12-31', dateDisplay: '۱۰ دی ۱۴۰۵',
    href: '/blog/customs-broker-exam-guide/',
    category: 'قوانین و مجوزهای تجارت', readTime: '۱۲ دقیقه', keyword: 'آزمون کارگزار گمرکی',
  },
  {
    slug: 'customs-broker-exam-sample-questions',
    title: 'نمونه سؤالات آزمون کارگزار گمرکی و برنامه آمادگی',
    h1: 'نمونه سؤالات آزمون کارگزار گمرکی؛ مباحث پرتکرار و برنامه مطالعه',
    shortDesc: 'نقشه راه مطالعه قانون امور گمرکی، آیین‌نامه اجرایی، صادرات و واردات، تعرفه و تشریفات گمرکی همراه با نمونه تمرین.',
    datePublished: '2026-12-31', dateDisplay: '۱۰ دی ۱۴۰۵',
    href: '/blog/customs-broker-exam-sample-questions/',
    category: 'قوانین و مجوزهای تجارت', readTime: '۱۰ دقیقه', keyword: 'نمونه سوالات آزمون کارگزار گمرکی',
  },
  {
    slug: 'tobacco-dust-powder-quality-export-guide',
    title: 'خاک توتون و پودر توتون؛ کیفیت، قیمت و صادرات',
    h1: 'خاک توتون و پودر توتون چیست؟ راهنمای تشخیص کیفیت، خرید عمده و صادرات',
    shortDesc: 'تفاوت خاک و پودر توتون، شاخص‌های کنترل کیفیت، نمونه‌برداری، بسته‌بندی، ایمنی، عوامل قیمت و الزامات قانونی صادرات ضایعات توتون.',
    datePublished: '2026-12-31', dateDisplay: '۱۰ دی ۱۴۰۵',
    href: '/blog/tobacco-dust-powder-quality-export-guide/',
    category: 'مواد اولیه و ضایعات صنعتی', readTime: '۱۲ دقیقه', keyword: 'خاک توتون و پودر توتون',
  },
];

// ==========================================
// ORGANIZATION STRUCTURED DATA
// ==========================================

export const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  description: 'پلتفرم منبع‌یابی، تأمین کالا و ارتباط تجاری B2B برای خریداران، تولیدکنندگان و تأمین‌کنندگان.',
  sameAs: SITE.sameAs,
  email: SITE.email,
  telephone: SITE.telephone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address,
    addressLocality: 'Urmia',
    addressRegion: 'West Azerbaijan',
    addressCountry: 'IR',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: SITE.telephone,
      contactType: 'business inquiries',
      availableLanguage: ['Persian', 'English'],
    },
    {
      '@type': 'ContactPoint',
      telephone: SITE.office,
      contactType: 'customer service',
      availableLanguage: ['Persian'],
    },
  ],
};

export const WEBSITE_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'fa-IR',
  publisher: {
    '@id': `${SITE.url}/#organization`,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE.url}/marketplace/?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
};
