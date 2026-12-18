import { withBasePath } from '@/shared/config';

interface IphoneMockupProps {
  screenSrc: string;
  alt: string;
  darkStatus?: boolean;
  priority?: boolean;
  className?: string;
}

export function IphoneMockup({
  screenSrc,
  alt,
  darkStatus = false,
  priority = false,
  className = '',
}: IphoneMockupProps) {
  return (
    <div
      className={`relative rounded-[42px] p-[10px] bg-[#1B2326] border-2 border-[#47565A] shadow-[0_24px_60px_rgba(16,26,28,0.22)] select-none ${className}`}
    >
      <div
        className={`relative overflow-hidden rounded-[32px] ${
          darkStatus ? 'bg-[#121A1C]' : 'bg-[#FAF6EF]'
        }`}
      >
        {/* Clean iOS Status Bar + Dynamic Island */}
        <div
          className={`flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-bold tabular-nums ${
            darkStatus
              ? 'bg-[#121A1C] text-[#EEF2F1]'
              : 'bg-[#FAF6EF] text-[#1E2A2F]'
          }`}
        >
          <span>9:41</span>
          <span
            aria-hidden="true"
            className="w-[76px] h-[19px] rounded-full bg-[#0C1012]"
          />
          <span className="text-[10px] tracking-tight opacity-80">5G · 100%</span>
        </div>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(screenSrc)}
          alt={alt}
          width={360}
          height={780}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="w-full h-auto block"
        />
      </div>
    </div>
  );
}
