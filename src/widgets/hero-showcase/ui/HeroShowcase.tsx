'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { usePreferences } from '@/features/preferences';
import { withBasePath } from '@/shared/config';
import { IphoneMockup, VivuFloatingMascot } from '@/shared/ui';

type ScreenPreviewKey = 'today' | 'plan' | 'order' | 'night';

const SCREEN_PREVIEWS: Record<
  ScreenPreviewKey,
  { src: string; secondarySrc: string; dark: boolean; alt: string }
> = {
  today: {
    src: '/renders/today-light.webp',
    secondarySrc: '/renders/plan-light.webp',
    dark: false,
    alt: 'DiMo Today in Huế screen with live rain forecast and golden hour spots',
  },
  plan: {
    src: '/renders/plan-light.webp',
    secondarySrc: '/renders/explore-light.webp',
    dark: false,
    alt: 'DiMo personalized Huế Day 1 route timeline and map',
  },
  order: {
    src: '/renders/dish-order-light.webp',
    secondarySrc: '/renders/show-vendor-light.webp',
    dark: false,
    alt: 'DiMo free Vietnamese Order Card for Bún Bò Huế',
  },
  night: {
    src: '/renders/onboarding-dark.webp',
    secondarySrc: '/renders/today-dark.webp',
    dark: true,
    alt: 'DiMo Perfume River Night dark mode onboarding with Vivu lantern',
  },
};

export function HeroShowcase() {
  const { t, isDark, openDownloadFlow } = usePreferences();
  const [activeScreen, setActiveScreen] = useState<ScreenPreviewKey>('today');

  const currentPreview = SCREEN_PREVIEWS[activeScreen];

  return (
    <section className="relative overflow-hidden pt-6 pb-16 sm:pt-10 sm:pb-24">
      {/* Subtle Top-Right Watercolor Perfume River Backdrop Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-full lg:w-[54%] h-[620px] opacity-30 dark:opacity-25"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(isDark ? '/brand/hue-night.webp' : '/brand/hue-dawn.webp')}
          alt=""
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--background)] via-[var(--background)]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-[var(--background)]/50" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column (7 cols): Editorial Value Proposition & Conversion Cluster */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-[var(--surface)] border border-[var(--outline)] px-4 py-1.5 shadow-2xs">
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
              />
              <span className="text-xs sm:text-sm font-semibold text-[var(--primary)]">
                {t.hero.regionPill}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.12] text-[var(--ink)]">
              <span className="block">{t.hero.headlineLine1}</span>
              <span className="block">{t.hero.headlineLine2}</span>
              <span className="block text-[var(--primary)]">
                {t.hero.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg font-bold text-[var(--primary)]">
              {t.hero.promise}
            </p>

            <p className="mt-3 max-w-2xl text-base sm:text-[17px] text-[var(--ink-muted)] leading-relaxed">
              {t.hero.description}
            </p>

            {/* Primary Download CTAs + Desktop QR Scan Card */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => openDownloadFlow('ios')}
                className="cursor-pointer inline-flex items-center gap-3 rounded-2xl bg-[#1E2A2F] dark:bg-[var(--surface)] border border-[var(--outline)] px-5 py-3.5 text-left text-white dark:text-[var(--ink)] hover:opacity-92 transition-opacity min-w-[176px]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current shrink-0"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
                </svg>
                <div>
                  <span className="block text-[11px] opacity-80 leading-none">
                    {t.hero.appStoreTop}
                  </span>
                  <span className="block text-base font-bold leading-tight mt-0.5">
                    {t.hero.appStoreMain}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => openDownloadFlow('android')}
                className="cursor-pointer inline-flex items-center gap-3 rounded-2xl bg-[var(--primary)] px-5 py-3.5 text-left text-[var(--on-primary)] hover:opacity-92 transition-opacity min-w-[176px]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="w-6 h-6 fill-current shrink-0"
                >
                  <path d="M3.61 1.814L13.793 12 3.61 22.186a1.98 1.98 0 0 1-.61-1.43V3.244c0-.554.225-1.06.61-1.43zm11.26 11.26l2.79 2.79-11.24 6.49 8.45-9.28zm3.89-2.25l2.31 1.33c.83.48.83 1.26 0 1.74l-2.31 1.33-2.99-2.2 2.99-2.2zM6.42 1.654l11.24 6.49-2.79 2.79-8.45-9.28z" />
                </svg>
                <div>
                  <span className="block text-[10px] uppercase tracking-wider opacity-85 leading-none">
                    {t.hero.playStoreTop}
                  </span>
                  <span className="block text-base font-bold leading-tight mt-0.5">
                    {t.hero.playStoreMain}
                  </span>
                </div>
              </button>

              {/* Desktop Quick-Scan QR Card */}
              <div className="hidden md:flex items-center gap-3 rounded-2xl liquid-glass border border-[var(--outline)] px-3.5 py-2.5">
                <div className="rounded-lg bg-white p-1.5 border border-[#E4DDD0]">
                  <QRCodeSVG
                    value="https://www.instagram.com/dimo.vivu"
                    size={54}
                    fgColor="#0B7A6F"
                    bgColor="#FFFFFF"
                  />
                </div>
                <div className="pr-1">
                  <p className="text-xs font-bold text-[var(--ink)]">
                    {t.hero.qrTitle}
                  </p>
                  <p className="text-[11px] font-medium text-[var(--primary)] mt-0.5">
                    {t.hero.qrSub}
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Hairline-Separated Trust Metrics */}
            <div className="mt-9 pt-6 border-t border-[var(--outline)] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {t.hero.metrics.map((m) => (
                <div key={m.value}>
                  <p className="text-sm sm:text-base font-bold text-[var(--ink)] tabular-nums">
                    {m.value}
                  </p>
                  <p className="text-xs sm:text-[13px] text-[var(--ink-muted)] mt-0.5">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 cols): Interactive Dual-iPhone Showcase + Onboarding Vivu Mascot */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Screen Switcher Segmented Control */}
            <div
              role="tablist"
              aria-label="Preview DiMo app screens"
              className="mb-5 inline-flex flex-wrap justify-center gap-1 rounded-full bg-[var(--surface-variant)] p-1 border border-[var(--outline)]"
            >
              {(
                [
                  ['today', t.hero.screenTabs.today],
                  ['plan', t.hero.screenTabs.plan],
                  ['order', t.hero.screenTabs.order],
                  ['night', t.hero.screenTabs.night],
                ] as const
              ).map(([key, label]) => {
                const active = activeScreen === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveScreen(key)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[var(--surface)] text-[var(--primary)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full max-w-[420px] flex items-center justify-center">
              {/* Secondary Peek Phone */}
              <div className="hidden sm:block w-[225px] translate-x-16 translate-y-6 opacity-90 transition-all duration-300">
                <IphoneMockup
                  screenSrc={currentPreview.secondarySrc}
                  alt="Secondary DiMo screen preview"
                  darkStatus={currentPreview.dark}
                />
              </div>

              {/* Primary Foreground Phone */}
              <div className="w-[268px] sm:w-[272px] sm:-translate-x-14 z-10 transition-all duration-300">
                <IphoneMockup
                  screenSrc={currentPreview.src}
                  alt={currentPreview.alt}
                  darkStatus={currentPreview.dark}
                  priority
                />
              </div>
            </div>

            {/* Floating Onboarding Vivu Companion Pill */}
            <div className="-mt-6 z-20">
              <VivuFloatingMascot size={92} bubbleText={t.hero.vivuBubble} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
