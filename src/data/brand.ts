export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  cream: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  englishSlogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'nekohana',
  persianName: 'نِکوهانا',
  latinName: 'NekoHana',
  domainTitle: 'پوشاک زنانه وارداتی از ترکیه',
  slogan: 'لطیف مانند گلبرگ، جسور مانند گربه',
  englishSlogan: 'Soft as a petal, Bold as a cat',
  description:
    'فروشگاه اینترنتی نِکوهانا (NekoHana)؛ عرضه پوشاک زنانه وارداتی از ترکیه با تمرکز بر استایل‌های خاص، مدرن و دخترانه، همراه با امکان پرداخت دومرحله‌ای و ارسال فوری در تهران.',
  previewNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی و شرایط خرید نمونه هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/870281992_18099433076380214_482952031684001765_n_4b95e8d5.jpg`,
  palette: {
    primary: '#4a120c',
    primaryHover: '#2f0b07',
    primarySoft: 'rgba(74, 18, 12, 0.1)',
    secondary: '#6e4b3e',
    cream: '#fdf6c3',
    background: '#fffdf4',
    surface: '#ffffff',
    surfaceAlt: '#faf3c8',
    text: '#3a0f0a',
    muted: '#6e4b3e',
    border: '#e5d89e',
    dark: '#fdf6c3',
    darkElevated: '#f6eb9f',
  },
  searchKeywords: [
    'پیراهن ساتن',
    'ترنچ کت ترک',
    'کت توئید',
    'ست لنین',
    'شلوار جین بگ',
    'کیف چرم',
    'شال ابریشم',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-cream', palette.cream);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
