import type { CategoryId } from './categories';

import satinDressImg from '../assets/images/product_satin_dress_1797687873328.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_1797687872682.jpg';
import tweedJacketImg from '../assets/images/product_tweed_jacket_1797687872183.jpg';
import linenSetImg from '../assets/images/product_linen_set_1797687873266.jpg';
import leatherBagImg from '../assets/images/product_leather_bag_1797687877713.jpg';
import silkBlouseSvg from '../assets/images/product_silk_blouse.svg';
import wideDenimSvg from '../assets/images/product_wide_denim.svg';
import knitCardiganSvg from '../assets/images/product_knit_cardigan.svg';
import pleatedSkirtSvg from '../assets/images/product_pleated_skirt.svg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'nh-satin-wrap-dress',
    title: 'پیراهن میدی ساتن چپ‌وراست ترک مدل رزآ',
    englishModel: 'Rosa Satin Wrap Midi Dress',
    brandName: 'NekoHana',
    categoryId: 'dresses',
    categoryLabel: 'پیراهن و مجلسی',
    image: satinDressImg,
    gallery: [satinDressImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'پیراهن میدی با پارچه ساتن ابریشمی لطیف، یقه هفت چپ‌وراست و کمربند پارچه‌ای قابل تنظیم.',
    fullDescription:
      'این مدل نمونه برای نمایش پیراهن‌های مجلسی و نیمه‌مجلسی وارداتی ترکیه در فروشگاه نِکوهانا طراحی شده است. ایستایی ریزش‌دار ساتن، آستین‌های کش‌دار لطیف و قد میدی، ترکیبی ظریف و دخترانه برای مهمانی‌ها و دورهمی‌های خاص می‌سازد.',
    variants: [
      {
        id: 'rosa-dusty-s',
        label: 'کالباسی رز · سایز ۳۶ / S',
        colorName: 'کالباسی رز',
        colorHex: '#C5968D',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 3850000,
        originalPrice: 4300000,
        stock: 6,
        image: satinDressImg,
      },
      {
        id: 'rosa-dusty-m',
        label: 'کالباسی رز · سایز ۳۸ / M',
        colorName: 'کالباسی رز',
        colorHex: '#C5968D',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 3850000,
        originalPrice: 4300000,
        stock: 4,
        image: satinDressImg,
      },
      {
        id: 'rosa-dusty-l',
        label: 'کالباسی رز · سایز ۴۰ / L',
        colorName: 'کالباسی رز',
        colorHex: '#C5968D',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 3850000,
        stock: 0,
        image: satinDressImg,
      },
      {
        id: 'rosa-burgundy-m',
        label: 'عنابی شیک · سایز ۳۸ / M',
        colorName: 'عنابی شیک',
        colorHex: '#6B1D14',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 3980000,
        stock: 5,
        image: satinDressImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن ابریشم مات با لطافت بالا و عدم برق زننده' },
      { label: 'قد لباس', value: 'میدی (حدود ۱۱۸ تا ۱۲۲ سانتی‌متر)' },
      { label: 'فرم و یقه', value: 'چپ‌وراست با کمربند گره‌ای هم‌رنگ' },
      { label: 'مبدأ طراحی', value: 'وارداتی از ترکیه (اطلاعات نمونه)' },
      { label: 'نگهداری و شستشو', value: 'شستشوی ملایم با آب سرد یا خشکشویی؛ اتو با بخار غیرمستقیم' },
    ],
    faqs: [
      {
        question: 'آیا تن‌خور این پیراهن آزاد است یا جذب؟',
        answer: 'مدل چپ‌وراست با کمربند پارچه‌ای امکان تنظیم دور کمر را می‌دهد و دامن آن حالت ریزش‌دار و آزاد دارد.',
      },
      {
        question: 'امکان خرید دومرحله‌ای این محصول چگونه است؟',
        answer: 'در نسخه اصلی فروشگاه نِکوهانا، مبلغ سفارش در دو مرحله قابل پرداخت خواهد بود. این پیش‌نمایش بدون درگاه پرداخت واقعی است.',
      },
    ],
  },
  {
    id: 'nh-camel-trench',
    title: 'ترنچ کت گاباردین کمربنددار وارداتی ترک مدل آنکارا',
    englishModel: 'Belted Gabardine Trench Coat',
    brandName: 'NekoHana',
    categoryId: 'outerwear',
    categoryLabel: 'کت و ترنچ کت',
    image: trenchCoatImg,
    gallery: [trenchCoatImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش',
    bestSellerRank: 2,
    shortDescription:
      'ترنچ کت اورسایز کلاسیک با پارچه گاباردین پنبه‌ای، دکمه‌های طرح لاک و کمربند سگک‌دار.',
    fullDescription:
      'ترنچ کت کلاسیک یکی از پایه‌های اصلی کمد مدرن پاییزی و بهاری است. برش آزاد، یقه پهن، اپل سرشانه و آستر سبک، استایلی مرتب و جسورانه برای استفاده روزمره شهری و سفر ایجاد می‌کند.',
    variants: [
      {
        id: 'trench-camel-s',
        label: 'شترمرغی (کمل) · سایز S/M',
        colorName: 'کمل کلاسیک',
        colorHex: '#C5A27B',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (آزاد)',
        price: 5400000,
        originalPrice: 6150000,
        stock: 7,
        image: trenchCoatImg,
      },
      {
        id: 'trench-camel-l',
        label: 'شترمرغی (کمل) · سایز L/XL',
        colorName: 'کمل کلاسیک',
        colorHex: '#C5A27B',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL (آزاد)',
        price: 5400000,
        originalPrice: 6150000,
        stock: 3,
        image: trenchCoatImg,
      },
      {
        id: 'trench-espresso-m',
        label: 'قهوه‌ای اسپرسو · سایز S/M',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4A120C',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M (آزاد)',
        price: 5650000,
        stock: 2,
        image: trenchCoatImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'گاباردین پنبه‌ای ضدچروک با آستر ساتن' },
      { label: 'فصل مناسب', value: 'بهار و پاییز' },
      { label: 'قد ترنچ کت', value: 'حدود ۱۱۵ سانتی‌متر' },
      { label: 'جزئیات', value: 'دکمه‌های دو ردیفه طرح لاک، سگک مچ و کمربند' },
      { label: 'کشور مبدأ', value: 'ترکیه (مشخصات نمونه)' },
    ],
    faqs: [
      {
        question: 'آیا برای زیر ترنچ کت می‌توان بافت پوشید؟',
        answer: 'بله، الگوی اورسایز این مدل فضای مناسبی برای لایه‌بندی روی بلوز یا بافت سبک در روزهای خنک دارد.',
      },
    ],
  },
  {
    id: 'nh-boucle-tweed-jacket',
    title: 'کت کراپ بوکله توئید عنابی با دکمه طلایی مات',
    englishModel: 'Rosewood Tweed Cropped Jacket',
    brandName: 'NekoHana',
    categoryId: 'outerwear',
    categoryLabel: 'کت و ترنچ کت',
    image: tweedJacketImg,
    gallery: [tweedJacketImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند فصل',
    bestSellerRank: 3,
    shortDescription:
      'کت بافت توئید با ترکیب نخ عنابی و کرم، حاشیه ریش‌دوزی ظریف و دکمه‌های فلزی طلایی مات.',
    fullDescription:
      'کت کراپ توئید برای ساختن یک استایل شیک، متمایز و نیمه‌رسمی انتخابی بی‌نقص است. بافت برجسته پارچه در کنار جیب‌های تزئینی روی سینه، به‌زیبایی با شلوار جین بگ یا دامن پلیسه ست می‌شود.',
    variants: [
      {
        id: 'tweed-wine-36',
        label: 'عنابی بوکله · سایز ۳۶',
        colorName: 'عنابی بوکله',
        colorHex: '#6B1D14',
        optionGroupLabel: 'سایز',
        optionValue: '36',
        price: 4250000,
        originalPrice: 4780000,
        stock: 5,
        image: tweedJacketImg,
      },
      {
        id: 'tweed-wine-38',
        label: 'عنابی بوکله · سایز ۳۸',
        colorName: 'عنابی بوکله',
        colorHex: '#6B1D14',
        optionGroupLabel: 'سایز',
        optionValue: '38',
        price: 4250000,
        originalPrice: 4780000,
        stock: 6,
        image: tweedJacketImg,
      },
      {
        id: 'tweed-cream-38',
        label: 'کرم صدفی · سایز ۳۸',
        colorName: 'کرم صدفی',
        colorHex: '#EAE0CC',
        optionGroupLabel: 'سایز',
        optionValue: '38',
        price: 4250000,
        stock: 3,
        image: tweedJacketImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'توئید بوکله با آستر کامل داخلی' },
      { label: 'فرم و قد', value: 'کراپ ساختاردار (حدود ۵۰ سانتی‌متر)' },
      { label: 'یقه', value: 'گرد کلاسیک با لبه‌دوزی ریش ظریف' },
      { label: 'بسته‌شدن', value: '۵ عدد دکمه فلزی طلایی مات' },
    ],
    faqs: [
      {
        question: 'بهترین روش نگهداری از کت‌های توئید چیست؟',
        answer: 'برای حفظ بافت ظریف بوکله، بهتر است از خشکشویی و چوب‌لباسی پهن استفاده کنید.',
      },
    ],
  },
  {
    id: 'nh-linen-coord-set',
    title: 'ست دوتکه جلیقه و شلوار واید لنین کرم کره‌ای',
    englishModel: 'Butter Cream Linen Co-ord Set',
    brandName: 'NekoHana',
    categoryId: 'sets',
    categoryLabel: 'ست و دوتکه',
    image: linenSetImg,
    gallery: [linenSetImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'ست هماهنگ شامل جلیقه دکمه‌دار خوش‌دوخت و شلوار واید فاق‌بلند از پارچه لنین خنک.',
    fullDescription:
      'اگر به دنبال یک استایل شیک، ساده و بی‌دردسر هستید، ست جلیقه و شلوار لنین وارداتی انتخابی هوشمندانه است. هر تکه را می‌توانید هم به‌صورت ست و هم جداگانه با بلوزها و کت‌های دیگر ترکیب کنید.',
    variants: [
      {
        id: 'linen-cream-s',
        label: 'کرم کره‌ای · سایز ۳۶ / S',
        colorName: 'کرم کره‌ای',
        colorHex: '#EFE8D5',
        optionGroupLabel: 'سایز',
        optionValue: '36 / S',
        price: 4680000,
        originalPrice: 5250000,
        stock: 8,
        image: linenSetImg,
      },
      {
        id: 'linen-cream-m',
        label: 'کرم کره‌ای · سایز ۳۸ / M',
        colorName: 'کرم کره‌ای',
        colorHex: '#EFE8D5',
        optionGroupLabel: 'سایز',
        optionValue: '38 / M',
        price: 4680000,
        originalPrice: 5250000,
        stock: 5,
        image: linenSetImg,
      },
      {
        id: 'linen-cream-l',
        label: 'کرم کره‌ای · سایز ۴۰ / L',
        colorName: 'کرم کره‌ای',
        colorHex: '#EFE8D5',
        optionGroupLabel: 'سایز',
        optionValue: '40 / L',
        price: 4680000,
        stock: 2,
        image: linenSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'جلیقه دکمه‌دار + شلوار واید پیله‌دار' },
      { label: 'جنس پارچه (نمونه)', value: 'لنین طبیعی ترکیبی سبک و تنفس‌پذیر' },
      { label: 'فرم شلوار', value: 'فاق‌بلند و آزاد (Wide Leg)' },
      { label: 'دکمه‌ها', value: '۵ دکمه هم‌رنگ با بافت مات' },
    ],
    faqs: [
      {
        question: 'آیا پارچه لنین بدن‌نما است؟',
        answer: 'برای رنگ‌های روشن، استفاده از زیرپوش هم‌رنگ پوست توصیه می‌شود؛ جلیقه دارای بافت متراکم و لایه داخلی است.',
      },
    ],
  },
  {
    id: 'nh-mini-leather-bag',
    title: 'کیف مینی دوشی و دستی چرم مصنوعی عنابی نِکوهانا',
    englishModel: 'Structured Mini Mahogany Bag',
    brandName: 'NekoHana',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: leatherBagImg,
    gallery: [leatherBagImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'کیف کوچک ساختاردار با رنگ عنابی تیره، قفل فلزی طلایی برس‌خورده و بند دوشی قابل تنظیم.',
    fullDescription:
      'این کیف مینی با فرم مستطیلی ظریف و رنگ الهام‌گرفته از هویت بصری نِکوهانا، تکمیل‌کننده ایده‌آل استایل‌های دخترانه و رسمی است. فضای داخلی آن برای گوشی، کارت‌پول، کلید و لوازم ضروری روزانه طراحی شده است.',
    variants: [
      {
        id: 'bag-mahogany-std',
        label: 'عنابی ماهاگونی · تک‌سایز',
        colorName: 'عنابی ماهاگونی',
        colorHex: '#4A120C',
        optionGroupLabel: 'نوع بند',
        optionValue: 'دسته کوتاه + بند دوشی قابل جداشدن',
        price: 2490000,
        originalPrice: 2890000,
        stock: 9,
        image: leatherBagImg,
      },
      {
        id: 'bag-espresso-std',
        label: 'قهوه‌ای شکلاتی · تک‌سایز',
        colorName: 'قهوه‌ای شکلاتی',
        colorHex: '#3A231E',
        optionGroupLabel: 'نوع بند',
        optionValue: 'دسته کوتاه + بند دوشی قابل جداشدن',
        price: 2490000,
        stock: 4,
        image: leatherBagImg,
      },
    ],
    specs: [
      { label: 'ابعاد تقریبی (نمونه)', value: 'عرض ۲۰ × ارتفاع ۱۶ × عمق ۹ سانتی‌متر' },
      { label: 'جنس رویه', value: 'چرم مصنوعی باکیفیت مات و ضدخش' },
      { label: 'یراق‌آلات', value: 'فلزی طلایی مات با قفل فشاری' },
      { label: 'کاربری', value: 'دستی و دوشی با بند قابل تنظیم' },
    ],
    faqs: [
      {
        question: 'آیا گوشی موبایل داخل کیف جا می‌شود؟',
        answer: 'بله، ابعاد داخلی برای اکثر گوشی‌های استاندارد همراه با کیف پول کوچک مناسب است.',
      },
    ],
  },
  {
    id: 'nh-silk-bow-blouse',
    title: 'بلوز حریر یقه پاپیونی عاجی با دکمه‌های مرواریدی',
    englishModel: 'Ivory Bow-Tie Silk Blouse',
    brandName: 'NekoHana',
    categoryId: 'tops',
    categoryLabel: 'بلوز و بافت',
    image: silkBlouseSvg,
    gallery: [silkBlouseSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'بلوز لطیف حریر کرم عاجی با کراوات پاپیونی عنابی متمایز و سرآستین دکمه‌دار.',
    fullDescription:
      'طراحی ترکیبی سفید عاجی با یقه پاپیونی عنابی، جلوه‌ای زنانه، رمانتیک و درعین‌حال مدرن دارد که زیر کت‌های توئید یا همراه با شلوار پارچه‌ای عالی به نظر می‌رسد.',
    variants: [
      {
        id: 'blouse-ivory-s',
        label: 'عاجی / عنابی · سایز S',
        colorName: 'عاجی / عنابی',
        colorHex: '#FAF5EB',
        optionGroupLabel: 'سایز',
        optionValue: 'S (36-38)',
        price: 1890000,
        originalPrice: 2150000,
        stock: 11,
        image: silkBlouseSvg,
      },
      {
        id: 'blouse-ivory-m',
        label: 'عاجی / عنابی · سایز M',
        colorName: 'عاجی / عنابی',
        colorHex: '#FAF5EB',
        optionGroupLabel: 'سایز',
        optionValue: 'M (38-40)',
        price: 1890000,
        stock: 7,
        image: silkBlouseSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'حریر کرپ لطیف و سبک' },
      { label: 'مدل یقه', value: 'یقه ایستاده با بند پاپیونی' },
      { label: 'دکمه‌ها', value: 'مرواریدی ظریف هم‌رنگ پارچه' },
    ],
    faqs: [],
  },
  {
    id: 'nh-wide-denim-jeans',
    title: 'شلوار جین واید بگ فاق‌بلند سنگ‌شور روشن ترک',
    englishModel: 'High-Waist Wide Leg Denim',
    brandName: 'NekoHana',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: wideDenimSvg,
    gallery: [wideDenimSvg],
    hasVariants: true,
    bestSellerRank: 7,
    shortDescription:
      'شلوار جین بدون کش با دوخت تمیز، کمر فاق‌بلند و ایستایی کاملاً آزاد تا روی کفش.',
    fullDescription:
      'جین‌های فاق‌بلند واید یکی از ترندهای محبوب پوشاک ترکیه‌ای هستند که پاها را کشیده‌تر نشان می‌دهند و برای استایل روزمره دخترانه با کت کوتاه یا بافت عالی‌اند.',
    variants: [
      {
        id: 'denim-blue-36',
        label: 'آبی سنگ‌شور · سایز ۳۶',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#7D96B5',
        optionGroupLabel: 'سایز',
        optionValue: '36',
        price: 2350000,
        stock: 10,
        image: wideDenimSvg,
      },
      {
        id: 'denim-blue-38',
        label: 'آبی سنگ‌شور · سایز ۳۸',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#7D96B5',
        optionGroupLabel: 'سایز',
        optionValue: '38',
        price: 2350000,
        stock: 8,
        image: wideDenimSvg,
      },
      {
        id: 'denim-blue-40',
        label: 'آبی سنگ‌شور · سایز ۴۰',
        colorName: 'آبی سنگ‌شور',
        colorHex: '#7D96B5',
        optionGroupLabel: 'سایز',
        optionValue: '40',
        price: 2350000,
        stock: 3,
        image: wideDenimSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین کتان ۱۰۰٪ بدون کش، تن‌خور ساختاردار' },
      { label: 'فاق', value: 'فاق‌بلند (High Waist)' },
      { label: 'قد شلوار', value: 'حدود ۱۰۷ سانتی‌متر' },
    ],
    faqs: [],
  },
  {
    id: 'nh-knit-cardigan',
    title: 'کاردیگان بافتنی دکمه‌دار کرم کره‌ای مدل هانا',
    englishModel: 'Hana Cable Knit Cardigan',
    brandName: 'NekoHana',
    categoryId: 'tops',
    categoryLabel: 'بلوز و بافت',
    image: knitCardiganSvg,
    gallery: [knitCardiganSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'ژاکت بافتنی ظریف با دکمه‌های قهوه‌ای تیره طرح لاک، یقه هفت و جیب‌های کاربردی جلو.',
    fullDescription:
      'رنگ گرم و کره‌ای این کاردیگان الهام‌گرفته از پالت نِکوهانا است؛ لطیف روی پوست، مناسب روزهای خنک پاییز و زمستان و به‌راحتی با شلوار جین یا دامن ساتن ست می‌شود.',
    variants: [
      {
        id: 'cardigan-butter-free',
        label: 'کرم کره‌ای · فری‌سایز (۳۶ تا ۴۲)',
        colorName: 'کرم کره‌ای',
        colorHex: '#F5E5B8',
        optionGroupLabel: 'سایز',
        optionValue: 'Free Size (36–42)',
        price: 2180000,
        originalPrice: 2490000,
        stock: 12,
        image: knitCardiganSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'نخ اکریلیک و ویسکوز ضدحساسیت لطیف' },
      { label: 'سایزبندی', value: 'فری‌سایز مناسب ۳۶ تا ۴۲' },
      { label: 'مدل یقه', value: 'یقه هفت با مچ و لبه کش‌بافت' },
    ],
    faqs: [],
  },
  {
    id: 'nh-pleated-midi-skirt',
    title: 'دامن میدی پلیسه ساتن عنابی با کمر کشی مخفی',
    englishModel: 'Burgundy Pleated Satin Skirt',
    brandName: 'NekoHana',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار و دامن',
    image: pleatedSkirtSvg,
    gallery: [pleatedSkirtSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'دامن میدی پلیسه ریز با درخشش ملایم ساتن و حرکت روان هنگام راه‌رفتن.',
    fullDescription:
      'این دامن پلیسه عنابی با بافت نرم و کمری راحت، گزینه جذابی برای استایل‌های کافه‌ای، نیمه‌رسمی و مهمانی‌ها با بوت کوتاه یا کفش کالج است.',
    variants: [
      {
        id: 'skirt-wine-s',
        label: 'عنابی تیره · سایز S/M',
        colorName: 'عنابی تیره',
        colorHex: '#6B1D14',
        optionGroupLabel: 'سایز',
        optionValue: 'S / M',
        price: 1950000,
        stock: 8,
        image: pleatedSkirtSvg,
      },
      {
        id: 'skirt-wine-l',
        label: 'عنابی تیره · سایز L/XL',
        colorName: 'عنابی تیره',
        colorHex: '#6B1D14',
        optionGroupLabel: 'سایز',
        optionValue: 'L / XL',
        price: 1950000,
        stock: 4,
        image: pleatedSkirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ساتن مات پلیسه دائمی' },
      { label: 'قد دامن', value: 'حدود ۸۲ سانتی‌متر (میدی)' },
      { label: 'نوع کمر', value: 'کشی مخفی برای تن‌خور راحت' },
    ],
    faqs: [],
  },
  {
    id: 'nh-petal-silk-scarf',
    title: 'شال ابریشم توییل طرح گلبرگ و حاشیه عنابی',
    englishModel: 'NekoHana Petal Silk Scarf',
    brandName: 'NekoHana',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: silkScarfSvg,
    gallery: [silkScarfSvg],
    hasVariants: false,
    shortDescription:
      'شال لطیف ابریشم توییل با زمینه کرم کره‌ای، کادر عنابی و نقش الهام‌گرفته از نشان نِکوهانا.',
    fullDescription:
      'این اکسسوری امضادار برای تکمیل استایل‌های ساده و مینیمال طراحی شده است و هم به‌عنوان شال و هم به‌عنوان اکسسوری دسته کیف یا کمربند تزئینی کاربرد دارد.',
    variants: [
      {
        id: 'scarf-petal-std',
        label: 'کرم کره‌ای / عنابی · ۹۰×۹۰',
        colorName: 'کرم کره‌ای / عنابی',
        colorHex: '#FDF6C3',
        optionGroupLabel: 'ابعاد',
        optionValue: '90 × 90 cm',
        price: 980000,
        originalPrice: 1180000,
        stock: 15,
        image: silkScarfSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'ابریشم توییل لطیف با دور دوز تمیز' },
      { label: 'ابعاد', value: '۹۰ × ۹۰ سانتی‌متر (مربعی)' },
      { label: 'رنگ‌بندی', value: 'کرم کره‌ای با حاشیه عنابی ماهاگونی' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
