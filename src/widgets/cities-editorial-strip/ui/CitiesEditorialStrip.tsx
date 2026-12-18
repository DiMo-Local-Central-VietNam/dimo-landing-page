'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CITY_GUIDES } from '@/entities/city-guide';
import { usePreferences } from '@/features/preferences';
import { withBasePath } from '@/shared/config';

export function CitiesEditorialStrip() {
  const { t } = usePreferences();

  return (
    <section id="cities" className="py-16 sm:py-22 border-t border-[var(--outline)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
            {t.cities.heading}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[var(--ink-muted)]">
            {t.cities.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CITY_GUIDES.map((city) => (
            <Link
              key={city.slug}
              href={`/${city.slug}`}
              className="group relative overflow-hidden rounded-[26px] h-[420px] block border border-[var(--outline)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(city.heroImage)}
                alt={`${city.name} local travel guide`}
                width={480}
                height={520}
                loading="lazy"
                className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-92"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0E1618]/92 via-[#0E1618]/32 to-transparent" />

              {/* Top Gold Seal Pill */}
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-[#121A1C]/80 backdrop-blur-md px-3.5 py-1.5 text-xs font-semibold text-white">
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full bg-[#D4A63A]"
                />
                <span>{t.cities.verifiedBadge}</span>
              </div>

              {/* Bottom Full-Bleed Scrim Overlay Content */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <h3 className="font-serif text-3xl font-semibold tracking-tight">
                  {city.name}
                </h3>
                <p className="mt-1 text-xs font-bold text-[#FFB571] tabular-nums">
                  {city.cardStats}
                </p>
                <p className="mt-1.5 text-sm text-white/85 leading-snug">
                  {city.cardSummary}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#3CC5B3] group-hover:underline">
                  <span>{t.cities.exploreGuideCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
