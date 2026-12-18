'use client';

import { useState } from 'react';
import { ArrowRight, CloudRain, Sun } from 'lucide-react';
import { SAMPLE_CITY_ROUTES, type CitySlug } from '@/entities/route-stop';
import { usePreferences } from '@/features/preferences';
import { withBasePath } from '@/shared/config';

const CITY_ORDER: CitySlug[] = ['hue', 'hoi-an', 'da-nang'];

export function InteractiveRoutePlayground() {
  const { locale, t, openDownloadFlow } = usePreferences();
  const [citySlug, setCitySlug] = useState<CitySlug>('hue');
  const [rainMode, setRainMode] = useState(true);

  const route = SAMPLE_CITY_ROUTES[citySlug];

  return (
    <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--outline)] p-5 sm:p-8 flex flex-col justify-between">
      <div>
        {/* Top Row: Eyebrow + City Selector + Rain Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-bold tracking-tight text-[var(--primary)]">
            {t.interactive.routeBadge}
          </span>

          <button
            type="button"
            onClick={() => setRainMode((prev) => !prev)}
            aria-pressed={rainMode}
            className={`cursor-pointer inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-bold border transition-colors ${
              rainMode
                ? 'bg-[var(--rain-container)] border-[var(--rain)]/35 text-[var(--rain)]'
                : 'bg-[var(--background)] border-[var(--outline)] text-[var(--ink-muted)] hover:border-[var(--primary)]'
            }`}
          >
            {rainMode ? (
              <CloudRain className="w-4 h-4 shrink-0" />
            ) : (
              <Sun className="w-4 h-4 shrink-0 text-[var(--accent)]" />
            )}
            <span>
              {rainMode ? t.interactive.rainToggleOn : t.interactive.rainToggleOff}
            </span>
          </button>
        </div>

        {/* City Tabs */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {CITY_ORDER.map((slug) => {
            const item = SAMPLE_CITY_ROUTES[slug];
            const active = slug === citySlug;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => setCitySlug(slug)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-semibold border transition-colors ${
                  active
                    ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--on-primary)]'
                    : 'bg-[var(--background)] border-[var(--outline)] text-[var(--ink)] hover:border-[var(--primary)]'
                }`}
              >
                {item.cityLabel}
              </button>
            );
          })}
        </div>

        {/* Route Title */}
        <h3 className="mt-4 font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink)]">
          {route.routeTitle[locale]}
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] tabular-nums">
          {route.summaryMeta[locale]}
        </p>

        {/* Connected Vertical Route Thread Timeline */}
        <div className="mt-6 relative space-y-3.5">
          {/* Continuous Route Thread Vertical Line */}
          <div
            aria-hidden="true"
            className="hidden sm:block absolute left-[78px] top-6 bottom-6 w-[3px] rounded-full bg-[var(--route-thread)]/45"
          />

          {route.stops.map((stop, index) => {
            const swapped = Boolean(
              rainMode && stop.isRainSensitive && stop.rainReplacement,
            );
            const displayTitle = swapped
              ? stop.rainReplacement!.title
              : stop.title;
            const displayArea = swapped
              ? stop.rainReplacement!.areaAndCost[locale]
              : stop.areaAndCost[locale];
            const displayReason = swapped
              ? stop.rainReplacement!.reason[locale]
              : stop.reason[locale];
            const displayImage = swapped
              ? stop.rainReplacement!.image
              : stop.image;

            return (
              <div
                key={stop.id}
                className="relative flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5"
              >
                {/* Editorial Tabular Time + Lantern/Thread Node */}
                <div className="flex items-center gap-3 sm:w-[92px] shrink-0">
                  <span
                    className={`font-serif text-base sm:text-lg font-semibold tabular-nums w-[54px] ${
                      swapped ? 'text-[var(--rain)]' : 'text-[var(--primary)]'
                    }`}
                  >
                    {stop.time}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`hidden sm:inline-block w-3.5 h-3.5 rounded-full ring-4 ring-[var(--surface)] z-10 ${
                      swapped
                        ? 'bg-[var(--rain)]'
                        : index === 0
                          ? 'bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]'
                          : 'bg-[var(--route-thread)]'
                    }`}
                  />
                </div>

                {/* Stop Card */}
                <div
                  className={`flex-1 flex items-center gap-3.5 rounded-2xl p-3 border transition-colors ${
                    swapped
                      ? 'bg-[var(--rain-container)] border-[var(--rain)]/35'
                      : 'bg-[var(--background)] border-[var(--outline)]'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(displayImage)}
                    alt={displayTitle}
                    width={80}
                    height={80}
                    loading="lazy"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <h4 className="font-bold text-sm sm:text-base text-[var(--ink)] truncate">
                        {displayTitle}
                      </h4>
                    </div>
                    <p
                      className={`text-xs font-medium tabular-nums mt-0.5 ${
                        swapped ? 'text-[var(--rain)]' : 'text-[var(--primary)]'
                      }`}
                    >
                      {displayArea}
                    </p>
                    <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] mt-1 line-clamp-2 leading-snug">
                      {displayReason}
                    </p>
                    <p
                      className={`mt-1.5 text-[11px] font-semibold ${
                        swapped ? 'text-[var(--rain)]' : 'text-[var(--gold)]'
                      }`}
                    >
                      {swapped
                        ? t.interactive.rainSwapAppliedBadge
                        : t.interactive.verifiedStopBadge}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Action */}
      <div className="mt-6 pt-4 border-t border-[var(--outline)] flex items-center justify-between gap-3">
        <span className="text-xs text-[var(--ink-muted)]">
          Huế · Hội An · Đà Nẵng
        </span>
        <button
          type="button"
          onClick={() => openDownloadFlow('any')}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-xs sm:text-sm font-bold text-[var(--on-primary)] hover:opacity-95 transition-opacity"
        >
          <span>{t.interactive.openFullRouteCta}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
