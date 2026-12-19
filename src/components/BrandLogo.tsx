import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'dark', compact = false }: BrandLogoProps) {
  // When placed on butter-cream surfaces (`tone="dark"`), the logo melts seamlessly into the canvas!
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Unmodified NekoHana logo preserving original shape, aspect ratio (1:1), and colors */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-[#FDF6C3] shrink-0 ${
          isLightText ? 'border border-[#E8D99B]/60' : 'border border-[#4A120C]/12'
        } ${compact ? 'w-9 h-9' : 'w-11 h-11'}`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-sm' : 'text-lg'
          } ${isLightText ? 'text-[#FDF6C3]' : 'text-[#4A120C]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[11px] font-semibold tracking-[0.12em] mt-1 ${
              isLightText ? 'text-[#E7D8C5]' : 'text-[#6E4B3E]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
