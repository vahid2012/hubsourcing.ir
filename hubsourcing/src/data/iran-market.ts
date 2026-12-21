
export interface MarketProduct {
  slug: string;
  name: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  category: string;
  audience: string;
  href: string;
  related: string[];
  priority: number;
}

export const MARKET_PRODUCTS: MarketProduct[] = [
  {
    slug: 'phyto-original',
    name: 'قرص فیتو اصل',
    title: 'تأمین قرص فیتو اصل',
    h1: 'خرید و تأمین قرص فیتو اصل',
    description: 'اطلاعات تأمین، بررسی اصالت، شرایط خرید عمده و ارتباط با عرضه‌کنندگان قرص فیتو.',
    keywords: ['قرص فیتو اصل', 'خرید قرص فیتو', 'قیمت قرص فیتو', 'قرص فیتو عمده'],
    category: 'مکمل و زیبایی',
    audience: 'داروخانه‌ها، فروشگاه‌های معتبر و توزیع‌کنندگان مجاز',
    href: '/iran-market/products/phyto-original/',
    related: ['/iran-market/', '/iran-market/categories/beauty/'],
    priority: 1
  },
  {
    slug: 'bioxin-products',
    name: 'محصولات بیوکسین ترکیه',
    title: 'تأمین محصولات Bioxin ترکیه',
    h1: 'خرید عمده شامپو و محصولات بیوکسین ترکیه',
    description: 'راهنمای تأمین شامپو و محصولات مراقبت مو بیوکسین با بررسی اصالت و شرایط عرضه.',
    keywords: ['شامپو بیوکسین اصل', 'خرید شامپو بیوکسین', 'قیمت شامپو بیوکسین', 'محصولات بیوکسین ترکیه'],
    category: 'آرایشی و بهداشتی',
    audience: 'فروشگاه‌های آرایشی، داروخانه‌ها و پخش‌کنندگان',
    href: '/iran-market/products/bioxin-products/',
    related: ['/iran-market/products/phyto-original/', '/iran-market/categories/beauty/'],
    priority: 2
  },
  {
    slug: 'sheep-wool',
    name: 'پشم گوسفندی',
    title: 'تأمین و خرید عمده پشم گوسفندی',
    h1: 'خرید عمده پشم گوسفندی از تولیدکنندگان',
    description: 'ارتباط با تأمین‌کنندگان پشم گوسفندی و بررسی کیفیت، نوع، میزان تمیزی و شرایط تحویل.',
    keywords: ['خرید پشم گوسفندی', 'قیمت پشم گوسفندی', 'فروش عمده پشم خام', 'خریدار پشم گوسفندی'],
    category: 'مواد اولیه نساجی',
    audience: 'کارخانه‌های نساجی، ریسندگی و تولیدکنندگان عایق',
    href: '/iran-market/products/sheep-wool/',
    related: ['/iran-market/', '/iran-market/categories/raw-materials/'],
    priority: 3
  },
  {
    slug: 'dried-apples',
    name: 'سیب خشک',
    title: 'تأمین سیب خشک عمده',
    h1: 'خرید عمده سیب خشک از تولیدکنندگان ایرانی',
    description: 'منبع‌یابی سیب خشک با بررسی نوع برش، رطوبت، رنگ، کیفیت، بسته‌بندی و ظرفیت تولید.',
    keywords: ['خرید سیب خشک', 'قیمت سیب خشک عمده', 'فروش سیب خشک', 'تولیدکننده سیب خشک'],
    category: 'مواد غذایی',
    audience: 'عمده‌فروشان خشکبار، صنایع غذایی و بسته‌بندی',
    href: '/iran-market/products/dried-apples/',
    related: ['/buyers/apple/', '/buyers/dried-fruit/', '/buyers/dried-fruits/'],
    priority: 4
  },
  {
    slug: 'sugarcane-pith',
    name: 'PC Peat پیت نیشکر',
    title: 'تأمین پیت نیشکر برای گلخانه',
    h1: 'خرید عمده PC Peat و پیت نیشکر',
    description: 'معرفی بستر کشت تولیدشده از بخش پیت باگاس نیشکر و بررسی مشخصات فنی مناسب گلخانه.',
    keywords: ['خرید پیت نیشکر', 'PC Peat', 'قیمت پیت نیشکر', 'بستر کشت نیشکر', 'Sugarcane Bagasse Pith'],
    category: 'نهاده گلخانه‌ای',
    audience: 'گلخانه‌داران، تولیدکنندگان بستر کشت و مراکز کشاورزی',
    href: '/iran-market/products/sugarcane-pith/',
    related: ['/iran-market/products/cocopeat/', '/iran-market/categories/agriculture/'],
    priority: 5
  },
  {
    slug: 'cocopeat',
    name: 'کوکوپیت و پیت ماس',
    title: 'تأمین عمده کوکوپیت و پیت ماس',
    h1: 'خرید کوکوپیت و پیت ماس برای گلخانه',
    description: 'راهنمای خرید بستر کشت گلخانه‌ای با بررسی EC، pH، ظرفیت نگهداری آب، بافت و بسته‌بندی.',
    keywords: ['خرید کوکوپیت', 'قیمت کوکوپیت عمده', 'خرید پیت ماس', 'قیمت پیت ماس', 'کوکوپیت گلخانه'],
    category: 'نهاده گلخانه‌ای',
    audience: 'گلخانه‌داران، نهالستان‌ها و فروشندگان نهاده کشاورزی',
    href: '/iran-market/products/cocopeat/',
    related: ['/iran-market/products/sugarcane-pith/', '/iran-market/categories/agriculture/'],
    priority: 6
  },
  {
    slug: 'tobacco-waste',
    name: 'ضایعات توتون و دامار',
    title: 'تأمین ضایعات توتون و دامار',
    h1: 'خرید و فروش عمده ضایعات توتون و دامار',
    description: 'ارتباط با تأمین‌کنندگان ضایعات توتون با بررسی نوع، آنالیز، منشأ و الزامات قانونی معامله.',
    keywords: ['خرید ضایعات توتون', 'قیمت ضایعات توتون', 'خریدار خاک توتون', 'فروش عمده دامار'],
    category: 'مواد اولیه صنعتی',
    audience: 'واحدهای فرآوری و خریداران مجاز صنعتی',
    href: '/iran-market/products/tobacco-waste/',
    related: ['/buyers/tobacco-waste/', '/iran-market/categories/raw-materials/'],
    priority: 7
  },
  {
    slug: 'plastic-granules',
    name: 'گرانول پلاستیک',
    title: 'تأمین گرانول پلاستیک عمده',
    h1: 'خرید عمده گرانول پلاستیک از تولیدکننده',
    description: 'منبع‌یابی گرانول پلی‌اتیلن، پلی‌پروپیلن و سایر مواد اولیه پلیمری با بررسی گرید و مشخصات فنی.',
    keywords: ['خرید گرانول پلاستیک', 'قیمت گرانول', 'فروش گرانول پلی اتیلن', 'تأمین گرانول عمده'],
    category: 'مواد اولیه صنعتی',
    audience: 'کارخانه‌های تزریق پلاستیک، تولیدکنندگان لوله و صنایع بسته‌بندی',
    href: '/iran-market/products/plastic-granules/',
    related: ['/iran-market/categories/raw-materials/'],
    priority: 8
  },
  {
    slug: 'carton-packaging',
    name: 'کارتن و بسته‌بندی',
    title: 'تأمین کارتن عمده و بسته‌بندی صنعتی',
    h1: 'خرید عمده کارتن بسته‌بندی از تولیدکننده',
    description: 'ارتباط با کارخانه‌های تولید کارتن و بررسی ابعاد، تعداد لایه، نوع ورق، چاپ و تیراژ سفارش.',
    keywords: ['خرید کارتن عمده', 'قیمت کارتن بسته بندی', 'تولیدکننده کارتن', 'کارتن پنج لایه عمده'],
    category: 'بسته‌بندی',
    audience: 'تولیدکنندگان، فروشگاه‌های اینترنتی و صنایع غذایی',
    href: '/iran-market/products/carton-packaging/',
    related: ['/iran-market/categories/packaging/'],
    priority: 9
  },
  {
    slug: 'industrial-detergents',
    name: 'مواد شوینده صنعتی',
    title: 'تأمین مواد شوینده صنعتی عمده',
    h1: 'خرید عمده مواد شوینده صنعتی از تولیدکننده',
    description: 'منبع‌یابی مواد شوینده صنعتی و بررسی نوع مصرف، مشخصات فنی، بسته‌بندی و شرایط عرضه.',
    keywords: ['خرید مواد شوینده صنعتی', 'قیمت شوینده صنعتی', 'فروش عمده مواد شوینده', 'تولیدکننده شوینده صنعتی'],
    category: 'مواد شیمیایی',
    audience: 'شرکت‌های خدماتی، کارخانه‌ها و مراکز پخش',
    href: '/iran-market/products/industrial-detergents/',
    related: ['/iran-market/categories/raw-materials/'],
    priority: 10
  }
];

export const MARKET_CATEGORIES = [
  {
    slug: 'agriculture',
    title: 'نهاده‌ها و محصولات گلخانه‌ای',
    href: '/iran-market/categories/agriculture/'
  },
  {
    slug: 'beauty',
    title: 'آرایشی، بهداشتی و زیبایی',
    href: '/iran-market/categories/beauty/'
  },
  {
    slug: 'raw-materials',
    title: 'مواد اولیه و محصولات صنعتی',
    href: '/iran-market/categories/raw-materials/'
  },
  {
    slug: 'packaging',
    title: 'بسته‌بندی و ملزومات تولید',
    href: '/iran-market/categories/packaging/'
  }
];

export const MARKET_SEO = {
  title: 'بازار عمده ایران | ارتباط مستقیم خریداران و تأمین‌کنندگان',
  description:
    'منبع‌یابی و خرید عمده محصولات در ایران؛ ارتباط با تولیدکنندگان و تأمین‌کنندگان، بررسی مشخصات کالا و دریافت استعلام قیمت.',
  canonical: 'https://hubsourcing.ir/iran-market/'
};
