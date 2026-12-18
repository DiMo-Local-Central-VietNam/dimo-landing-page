import Link from 'next/link';
import { withBasePath } from '@/shared/config';

export default function NotFound() {
  return (
    <div className="min-h-screen paper-grain flex flex-col items-center justify-center p-6 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={withBasePath('/brand/vivu-hero.webp')}
        alt="Vivu"
        width={112}
        height={112}
        className="object-contain"
      />
      <h1 className="mt-5 font-serif text-3xl sm:text-4xl font-semibold text-[var(--ink)]">
        Ấy, Vivu took a wrong alley.
      </h1>
      <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)] max-w-md">
        This page doesn’t exist, or the trail moved indoors for the Huế rain.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-bold text-[var(--on-primary)]"
      >
        Back to DiMo Home
      </Link>
    </div>
  );
}
