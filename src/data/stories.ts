import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'dress'
  | 'coat'
  | 'jacket'
  | 'set'
  | 'bag'
  | 'scarf'
  | 'cardigan'
  | 'payment';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-new-season',
    title: 'پیراهن ساتن',
    icon: 'dress',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'لطافت ساتن با رنگ کالباسی رز',
        caption: 'مدل چپ‌وراست رزآ با قد میدی و تن‌خور ریزش‌دار برای درخشش در مهمانی‌ها.',
        accentLabel: 'کالکشن ویژه',
        targetProductId: 'nh-satin-wrap-dress',
        gradientClass: 'from-[#fdf6c3] via-[#f8eba2] to-[#f0de88]',
      },
      {
        id: 'st-1-2',
        headline: 'تنوع سایز و رنگ با موجودی نمونه',
        caption: 'سایز و رنگ دلخواه خود را پیش از افزودن به سبد خرید در صفحه محصول انتخاب کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'nh-satin-wrap-dress',
        gradientClass: 'from-[#fff9d1] via-[#f6e89d] to-[#edd87e]',
      },
    ],
  },
  {
    id: 'story-trench',
    title: 'ترنچ کت',
    icon: 'coat',
    badge: 'ترند',
    slides: [
      {
        id: 'st-2-1',
        headline: 'استایل کلاسیک استانبول با ترنچ کت',
        caption: 'مدل گاباردین کمربنددار با دکمه‌های طرح لاک و برش اورسایز شیک.',
        accentLabel: 'پیشنهاد فصل',
        targetProductId: 'nh-camel-trench',
        gradientClass: 'from-[#fdf5be] via-[#f6e799] to-[#ebd47c]',
      },
    ],
  },
  {
    id: 'story-tweed',
    title: 'کت توئید',
    icon: 'jacket',
    slides: [
      {
        id: 'st-3-1',
        headline: 'جسارت رنگ عنابی در بافت بوکله',
        caption: 'کت کراپ توئید با دکمه‌های طلایی مات، ایده‌آل برای ست‌کردن با جین بگ و دامن.',
        accentLabel: 'استایل خاص',
        targetProductId: 'nh-boucle-tweed-jacket',
        gradientClass: 'from-[#fdf6c3] via-[#f7e79c] to-[#edd580]',
      },
    ],
  },
  {
    id: 'story-sets',
    title: 'ست لنین',
    icon: 'set',
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سادگی لوکس با ست دوتکه کره‌ای',
        caption: 'جلیقه دکمه‌دار و شلوار واید لنین که هم با هم و هم جداگانه ست می‌شوند.',
        accentLabel: 'استایل روزانه',
        targetProductId: 'nh-linen-coord-set',
        gradientClass: 'from-[#fffad6] via-[#f9eea9] to-[#f1df8b]',
      },
    ],
  },
  {
    id: 'story-bag',
    title: 'کیف مینی',
    icon: 'bag',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کیف ساختاردار عنابی ماهاگونی',
        caption: 'همراه با دسته کوتاه و بند دوشی جداشدنی و قفل فلزی طلایی مات.',
        accentLabel: 'اکسسوری',
        targetProductId: 'nh-mini-leather-bag',
        gradientClass: 'from-[#fdf6c3] via-[#f5e598] to-[#ebd278]',
      },
    ],
  },
  {
    id: 'story-scarf',
    title: 'شال گلبرگ',
    icon: 'scarf',
    slides: [
      {
        id: 'st-6-1',
        headline: 'طرح اختصاصی گلبرگ و حاشیه عنابی',
        caption: 'شال ابریشم توییل ۹۰×۹۰ با پالت امضادار کرم کره‌ای نِکوهانا.',
        accentLabel: 'نشان نِکوهانا',
        targetProductId: 'nh-petal-silk-scarf',
        gradientClass: 'from-[#fff8cc] via-[#f8eb9f] to-[#eed982]',
      },
    ],
  },
  {
    id: 'story-cardigan',
    title: 'بافت پاییزی',
    icon: 'cardigan',
    slides: [
      {
        id: 'st-7-1',
        headline: 'کاردیگان لطیف کرم کره‌ای',
        caption: 'با دکمه‌های قهوه‌ای تیره و فرم راحت برای روزهای خنک و لایه‌بندی شیک.',
        accentLabel: 'بافت و بلوز',
        targetProductId: 'nh-knit-cardigan',
        gradientClass: 'from-[#fdf6c3] via-[#f7eaa3] to-[#edd882]',
      },
    ],
  },
  {
    id: 'story-payment',
    title: 'پرداخت آسان',
    icon: 'payment',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پرداخت دومرحله‌ای و ارسال فوری تهران',
        caption: 'مزیت‌های خرید از نِکوهانا برای تهیه پوشاک وارداتی ترکیه بدون فشار مالی یک‌باره (نمایشی).',
        accentLabel: 'مزیت نِکوهانا',
        targetProductId: 'nh-satin-wrap-dress',
        gradientClass: 'from-[#fff9d0] via-[#f8eaa0] to-[#edd77e]',
      },
    ],
  },
];
