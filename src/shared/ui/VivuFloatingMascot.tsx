import { withBasePath } from '@/shared/config';

interface VivuFloatingMascotProps {
  size?: number;
  bubbleText?: string;
  className?: string;
}

export function VivuFloatingMascot({
  size = 132,
  bubbleText,
  className = '',
}: VivuFloatingMascotProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div
        className="relative flex items-center justify-center shrink-0 vivu-float"
        style={{ width: size, height: size }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-2 rounded-full blur-xl opacity-55 vivu-glow"
          style={{
            background:
              'radial-gradient(circle, rgba(245,158,76,0.55) 0%, rgba(245,158,76,0) 72%)',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath('/brand/vivu-hero.webp')}
          alt="Vivu — DiMo Hội An lantern & Huế nón lá companion"
          width={size}
          height={size}
          className="relative z-10 object-contain drop-shadow-md select-none"
        />
      </div>
      {bubbleText ? (
        <div className="liquid-glass rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--ink)] shadow-sm border border-[var(--outline)] flex items-center gap-2 max-w-[270px]">
          <span
            aria-hidden="true"
            className="w-2 h-2 rounded-full bg-[var(--accent)] shrink-0 shadow-[0_0_8px_var(--accent)]"
          />
          <span className="leading-snug">{bubbleText}</span>
        </div>
      ) : null}
    </div>
  );
}
