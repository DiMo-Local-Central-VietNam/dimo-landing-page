'use client';

import { usePreferences } from '@/features/preferences';

export function PricingSection() {
  const { t, openDownloadFlow } = usePreferences();

  return (
    <section
      id="pricing"
      className="py-16 sm:py-22 border-t border-[var(--outline)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
            {t.pricing.heading}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[var(--ink-muted)]">
            {t.pricing.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {t.pricing.tiers.map((tier) => (
            <div
              key={tier.id}
              className={`rounded-[26px] bg-[var(--surface)] p-6 sm:p-8 flex flex-col justify-between ${
                tier.highlighted
                  ? 'border-2 border-[var(--primary)] shadow-sm'
                  : 'border border-[var(--outline)]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[var(--ink)]">
                    {tier.name}
                  </h3>
                  {tier.badge ? (
                    <span className="rounded-full bg-[var(--primary-container)] px-3 py-1 text-xs font-bold text-[var(--primary)]">
                      {tier.badge}
                    </span>
                  ) : null}
                </div>

                <p
                  className={`mt-4 font-serif text-4xl font-semibold tabular-nums ${
                    tier.highlighted ? 'text-[var(--primary)]' : 'text-[var(--ink)]'
                  }`}
                >
                  {tier.price}
                </p>
                <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)] tabular-nums">
                  {tier.period}
                </p>

                <div className="my-5 border-t border-[var(--outline)]" />

                <ul className="space-y-3">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink)]"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                          tier.highlighted
                            ? 'bg-[var(--primary)]'
                            : 'bg-[var(--accent)]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => openDownloadFlow('any')}
                className={`cursor-pointer mt-8 w-full rounded-2xl px-5 py-3.5 text-sm font-bold transition-opacity hover:opacity-92 ${
                  tier.highlighted
                    ? 'bg-[var(--primary)] text-[var(--on-primary)]'
                    : 'bg-[var(--surface-variant)] text-[var(--ink)]'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
