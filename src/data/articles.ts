import heroEditorialImg from '../assets/images/hero_nekohana_editorial_1797687871206.jpg';
import trenchCoatImg from '../assets/images/product_trench_coat_1797687872682.jpg';
import satinDressImg from '../assets/images/product_satin_dress_1797687873328.jpg';
import tweedJacketImg from '../assets/images/product_tweed_jacket_1797687872183.jpg';

export interface MagazineArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  author: string;
  dateLabel: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'art-capsule-istanbul',
    title: 'چگونه با ۶ تکه کلیدی، یک کمد کپسولی به سبک دختران استانبول بسازیم؟',
    excerpt:
      'انتخاب هوشمندانه‌ی رنگ‌های گرم و خنثی مثل کرم کره‌ای، کمل و عنابی کمک می‌کند با لباس‌های کمتر استایل‌های بیشتری خلق کنید.',
    content: [
      'راز خوش‌پوشی در استایل‌های ترکیه‌ای، انتخاب آیتم‌هایی با دوخت دقیق و رنگ‌های هماهنگ است که به سادگی در کنار یکدیگر قرار می‌گیرند.',
      'با داشتن یک ترنچ کت کلاسیک، ست جلیقه و شلوار لنین، کت کراپ توئید، بلوز حریر و یک کیف مینی ساختاردار می‌توانید از دورهمی‌های روزانه تا قرارهای نیمه‌رسمی همیشه آراسته باشید.',
      'اضافه‌کردن یک اکسسوری امضادار مثل شال ابریشم طرح گلبرگ، امضای شخصی شما را به یک استایل ساده اضافه می‌کند.',
    ],
    author: 'تحریریه نِکوهانا',
    dateLabel: 'آذر ۱۴۰۵',
    readTime: '۵ دقیقه',
    image: heroEditorialImg,
    featured: true,
  },
  {
    id: 'art-satin-care',
    title: 'اصول شستشو و نگهداری لباس‌های ساتن و حریر تا مثل روز اول بمانند',
    excerpt: 'چطور بدون آسیب رساندن به درخشش ملایم ساتن، آن را در خانه تمیز و اتو کنیم؟',
    content: [
      'پارچه‌های ساتن و حریر نیازمند مراقبت ملایم هستند؛ همیشه آن‌ها را به‌صورت پشت‌ورو با آب سرد و شوینده لطیف بشویید.',
      'برای صاف‌کردن چروک‌ها، از بخارگر عمودی یا اتو با دمای پایین روی لایه محافظ استفاده کنید تا بافت پارچه براق و بی‌نقص بماند.',
    ],
    author: 'راهنمای مد نِکوهانا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: satinDressImg,
  },
  {
    id: 'art-trench-styling',
    title: '۳ روش مدرن برای ست‌کردن ترنچ کت کمل در پاییز و بهار',
    excerpt: 'از استایل کژوال با شلوار جین بگ تا ترکیب مجلسی روی پیراهن میدی.',
    content: [
      'بستن کمربند ترنچ کت به حالت گره‌ای آزاد، فرم کمر را بدون رسمی‌شدن بیش‌ازحد تعریف می‌کند.',
      'برای استایل روزمره می‌توانید ترنچ کت را روی کاردیگان بافتنی و جین بگ بپوشید و با کیف عنابی کنتراست جذابی بسازید.',
    ],
    author: 'تحریریه نِکوهانا',
    dateLabel: 'آبان ۱۴۰۵',
    readTime: '۴ دقیقه',
    image: trenchCoatImg,
  },
  {
    id: 'art-tweed-guide',
    title: 'کت کراپ توئید را با چه شلوار و دامنی بپوشیم؟',
    excerpt: 'ترکیب لطافت بافت بوکله با استایل مدرن دخترانه و رسمی.',
    content: [
      'کت‌های کوتاه توئید در کنار شلوارهای فاق‌بلند یا دامن پلیسه ساتن تناسب بصری فوق‌العاده‌ای ایجاد می‌کنند و قد را کشیده‌تر نشان می‌دهند.',
    ],
    author: 'تحریریه نِکوهانا',
    dateLabel: 'مهر ۱۴۰۵',
    readTime: '۳ دقیقه',
    image: tweedJacketImg,
  },
];
