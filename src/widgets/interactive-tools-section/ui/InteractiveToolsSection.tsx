'use client';

import { OrderCardPlayground } from '@/features/order-card-playground';
import { usePreferences } from '@/features/preferences';
import { InteractiveRoutePlayground } from '@/features/route-playground';

export function InteractiveToolsSection() {
  const { t } = usePreferences();

  return (
    <section
      id="interactive-tools"
      className="py-16 sm:py-22 border-t border-[var(--outline)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
            {t.interactive.heading}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-[var(--ink-muted)]">
            {t.interactive.subheading}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-7 flex">
            <InteractiveRoutePlayground />
          </div>
          <div id="order-card-demo" className="lg:col-span-5 flex">
            <OrderCardPlayground />
          </div>
        </div>
      </div>
    </section>
  );
}
