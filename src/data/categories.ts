export type CategoryId =
  | 'all'
  | 'dresses'
  | 'outerwear'
  | 'tops'
  | 'sets'
  | 'bottoms'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های زنانه وارداتی نمونه در فروشگاه نِکوهانا',
  },
  {
    id: 'dresses',
    title: 'پیراهن و مجلسی',
    shortTitle: 'پیراهن',
    description: 'پیراهن‌های ساتن، میدی و مدل‌های خاص و دخترانه ترک',
  },
  {
    id: 'outerwear',
    title: 'کت و ترنچ کت',
    shortTitle: 'کت',
    description: 'ترنچ کت‌های گاباردین، کت توئید و پالتوهای سبک وارداتی',
  },
  {
    id: 'sets',
    title: 'ست و دوتکه',
    shortTitle: 'ست‌ها',
    description: 'ست‌های جلیقه و شلوار لنین، هماهنگ برای استایل روزمره و مهمانی',
  },
  {
    id: 'tops',
    title: 'بلوز و بافت',
    shortTitle: 'بلوز',
    description: 'بلوزهای حریر پاپیونی و کاردیگان‌های بافتنی لطیف',
  },
  {
    id: 'bottoms',
    title: 'شلوار و دامن',
    shortTitle: 'پایین‌تنه',
    description: 'شلوارهای جین بگ فاق‌بلند و دامن‌های پلیسه ساتن',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های چرمی مینی و شال‌های ابریشم طرح گلبرگ',
  },
];
