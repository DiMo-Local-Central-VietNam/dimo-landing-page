import { withBasePath } from '@/shared/config';

interface DimoWordmarkProps {
  height?: number;
  variant?: 'auto' | 'teal' | 'dark' | 'white';
  withMascot?: boolean;
  className?: string;
}

export function DimoWordmark({
  height = 30,
  variant = 'auto',
  withMascot = false,
  className = '',
}: DimoWordmarkProps) {
  if (withMascot) {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath('/brand/vivu-hero.webp')}
          alt="Vivu lantern mascot"
          width={Math.round(height * 1.32)}
          height={Math.round(height * 1.32)}
          className="object-contain select-none"
        />
        <DimoWordmark height={height} variant={variant} />
      </span>
    );
  }

  if (variant === 'auto') {
    return (
      <span className={`inline-flex items-center ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath('/brand/dimo-wordmark-teal.svg')}
          alt="DiMo"
          style={{ height: `${height}px`, width: 'auto' }}
          className="block dark:hidden select-none"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath('/brand/dimo-wordmark-dark.svg')}
          alt="DiMo"
          style={{ height: `${height}px`, width: 'auto' }}
          className="hidden dark:block select-none"
        />
      </span>
    );
  }

  const fileMap = {
    teal: '/brand/dimo-wordmark-teal.svg',
    dark: '/brand/dimo-wordmark-dark.svg',
    white: '/brand/dimo-wordmark-white.svg',
  };

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={withBasePath(fileMap[variant])}
      alt="DiMo"
      style={{ height: `${height}px`, width: 'auto' }}
      className={`select-none ${className}`}
    />
  );
}
