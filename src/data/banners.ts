import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/hero_nekohana_editorial_1797687871206.jpg';
import satinDressImg from '../assets/images/product_satin_dress_1797687873328.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_1797687872682.jpg';
import tweedJacketImg from '../assets/images/product_tweed_jacket_1797687872183.jpg';
import linenSetImg from '../assets/images/product_linen_set_1797687873266.jpg';
import leatherBagImg from '../assets/images/product_leather_bag_1797687877713.jpg';
import silkScarfSvg from '../assets/images/product_silk_scarf.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-editorial',
    eyebrow: 'کلکسیون پوشاک زنانه وارداتی از ترکیه',
    title: 'لطیف مانند گلبرگ، جسور مانند گربه',
    subtitle: 'استایل‌های خاص، شیک و دخترانه نِکوهانا با امکان پرداخت دومرحله‌ای و ارسال فوری در تهران',
    ctaLabel: 'مشاهده کلکسیون',
    targetCategory: 'all',
    image: heroEditorialImg,
    gradientBg: 'from-[#fdf6c3] via-[#f9eea6] to-[#f2e28d]',
  },
  {
    id: 'slide-outerwear',
    eyebrow: 'ترندهای پاییزی و بهاری استانبول',
    title: 'ترنچ کت‌ها و کت‌های توئید',
    subtitle: 'دوخت دقیق، رنگ‌های گرم و ماندگار برای ساختن استایلی متمایز در روزهای خنک شهر',
    ctaLabel: 'بررسی کت و ترنچ کت',
    targetCategory: 'outerwear',
    image: trenchCoatImg,
    gradientBg: 'from-[#fcf4bd] via-[#f6e89d] to-[#ebd781]',
  },
  {
    id: 'slide-dresses',
    eyebrow: 'درخشش ظریف در مهمانی‌ها',
    title: 'پیراهن‌های ساتن چپ‌وراست',
    subtitle: 'پارچه‌های ریزش‌دار با تن‌خور زنانه و رنگ‌بندی چشم‌نواز برای لحظه‌های خاص شما',
    ctaLabel: 'مشاهده پیراهن‌ها',
    targetProductId: 'nh-satin-wrap-dress',
    image: satinDressImg,
    gradientBg: 'from-[#fdf6c3] via-[#f7e9a8] to-[#eed992]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-dresses',
    tag: 'ظریف و مجلسی',
    title: 'پیراهن‌های ساتن',
    subtitle: 'ریزش‌دار و خاص',
    categoryId: 'dresses',
    image: satinDressImg,
    surfaceGradient: 'from-[#fdf6c3] via-[#f9eea9] to-[#f1e18e]',
  },
  {
    id: 'quad-outerwear',
    tag: 'پرفروش‌ترین ترند',
    title: 'کت توئید و ترنچ',
    subtitle: 'استایل مدرن شهری',
    categoryId: 'outerwear',
    image: tweedJacketImg,
    surfaceGradient: 'from-[#fcf3b6] via-[#f6e89d] to-[#edd985]',
  },
  {
    id: 'quad-sets',
    tag: 'راحت و شیک',
    title: 'ست‌های دوتکه لنین',
    subtitle: 'آماده برای ست‌کردن',
    categoryId: 'sets',
    image: linenSetImg,
    surfaceGradient: 'from-[#fff9d4] via-[#f8ecaa] to-[#efde92]',
  },
  {
    id: 'quad-accessories',
    tag: 'تکمیل‌کننده استایل',
    title: 'کیف چرم و شال ابریشم',
    subtitle: 'جزئیات امضادار',
    categoryId: 'accessories',
    image: leatherBagImg,
    surfaceGradient: 'from-[#fdf5bf] via-[#f5e69a] to-[#e9d480]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'b-mango', name: 'MANGO', subtitle: 'استایل مینیمال اروپایی' },
  { id: 'b-zara', name: 'ZARA', subtitle: 'ترندهای روز فصلی' },
  { id: 'b-stradivarius', name: 'Stradivarius', subtitle: 'مد مدرن دخترانه' },
  { id: 'b-massimo', name: 'Massimo Dutti', subtitle: 'دوخت کلاسیک و لوکس' },
  { id: 'b-ipekyol', name: 'İpekyol', subtitle: 'پوشاک زنانه ترکیه' },
  { id: 'b-koton', name: 'Koton', subtitle: 'استایل روزمره و شیک' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'b-twist', name: 'Twist', subtitle: 'طراحی خلاق و جسورانه' },
  { id: 'b-bershka', name: 'Bershka', subtitle: 'استایل جوان و کژوال' },
  { id: 'b-mavi', name: 'Mavi', subtitle: 'جین و کتان باکیفیت ترک' },
  { id: 'b-defacto', name: 'DeFacto', subtitle: 'لباس‌های کاربردی روز' },
  { id: 'b-lcw', name: 'TrendyolMilla', subtitle: 'محبوب‌ترین استایل آنلاین' },
  { id: 'b-network', name: 'NetWork', subtitle: 'مجلسی و شهری استانبول' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'کت و ترنچ کت‌های وارداتی',
    subtitle: 'دوخت تمیز گاباردین و بافت بوکله برای استایل شهری',
    categoryId: 'outerwear',
    image: trenchCoatImg,
  },
  {
    id: 'spot-accessories',
    title: 'اکسسوری‌های امضادار نِکوهانا',
    subtitle: 'کیف مینی عنابی و شال ابریشم طرح گلبرگ',
    categoryId: 'accessories',
    image: silkScarfSvg,
  },
];
