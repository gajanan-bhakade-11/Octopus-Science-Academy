import osaLogo from '../assets/osa-logo.png';
import { ACADEMY_INFO } from '../data/academy';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  size?: 'default' | 'lg';
}

export function BrandLogo({
  variant = 'dark',
  compact = false,
  size = 'default',
}: BrandLogoProps) {
  const isLight = variant === 'light';
  const isLarge = size === 'lg';

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <span
        className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white transition-transform duration-300 group-hover:scale-105 ${
          isLarge ? 'h-16 w-16 p-1.5' : 'h-12 w-12 p-1 sm:h-[52px] sm:w-[52px]'
        } ${
          isLight
            ? 'shadow-[0_10px_24px_-8px_rgba(0,0,0,0.6)] ring-2 ring-white/40'
            : 'shadow-[0_8px_20px_-8px_rgba(11,21,48,0.28)] ring-2 ring-[#DCE5F5]'
        }`}
      >
        <img
          src={osaLogo}
          alt="Octupus Science Academy (OSA) logo — We Make, We Develope, We Inspire"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-[0.04em] ${
            isLarge ? 'text-lg' : 'text-[15px] sm:text-base'
          } ${isLight ? 'text-white' : 'text-[#0B1530]'}`}
        >
          {ACADEMY_INFO.logoText}
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-semibold tracking-[0.2em] ${
              isLight ? 'text-[#8FBAFF]' : 'text-[#245BDB]'
            }`}
          >
            {ACADEMY_INFO.logoSubtext}
          </span>
        )}
      </span>
    </span>
  );
}
