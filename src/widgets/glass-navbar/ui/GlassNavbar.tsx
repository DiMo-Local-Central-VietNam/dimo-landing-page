'use client';

import Link from 'next/link';
import { Moon, Sun } from 'lucide-react';
import { usePreferences } from '@/features/preferences';
import { withBasePath } from '@/shared/config';
import type { Locale } from '@/shared/i18n';
import { DimoWordmark } from '@/shared/ui';

const LOCALES: Array<{ code: Locale; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'vi', label: 'VI' },
  { code: 'fr', label: 'FR' },
];

export function GlassNavbar() {
  const { locale, setLocale, isDark, toggleTheme, t, openDownloadFlow } =
    usePreferences();

  return (
    <>
      {/* Mobile Web-to-App Smart App Top Bar (< md) */}
      <div className="md:hidden border-b border-[var(--outline)] bg-[var(--surface)]/95 px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath('/brand/icon-192.png')}
            alt="DiMo App Icon"
            width={38}
            height={38}
            className="w-9 h-9 rounded-[9px] shrink-0"
          />
          <div className="min-w-0">
            <p className="text-xs font-bold text-[var(--ink)] truncate">
              {t.smartBanner.title}
            </p>
            <p className="text-[11px] text-[var(--ink-muted)] truncate">
              {t.smartBanner.subtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => openDownloadFlow('any')}
          className="cursor-pointer rounded-full bg-[var(--primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--on-primary)] shrink-0"
        >
          {t.smartBanner.cta}
        </button>
      </div>

      {/* Floating Liquid Glass Pill Navbar */}
      <header className="sticky top-3 sm:top-4 z-40 px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Main navigation"
          className="mx-auto max-w-7xl liquid-glass rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between gap-3"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-full"
          >
            <DimoWordmark height={26} withMascot />
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--ink)]">
            <a
              href="#interactive-tools"
              className="hover:text-[var(--primary)] transition-colors"
            >
              {t.nav.howItWorks}
            </a>
            <a
              href="#order-card-demo"
              className="hover:text-[var(--primary)] transition-colors"
            >
              {t.nav.orderCards}
            </a>
            <a
              href="#cities"
              className="hover:text-[var(--primary)] transition-colors"
            >
              {t.nav.cityGuides}
            </a>
            <a
              href="#pricing"
              className="hover:text-[var(--primary)] transition-colors"
            >
              {t.nav.pricing}
            </a>
          </div>

          <div className="flex items-center gap-2">
            {/* Segmented EN · VI · FR Switcher */}
            <div
              role="group"
              aria-label="Language selector"
              className="inline-flex items-center rounded-full bg-[var(--surface-variant)] p-0.5 border border-[var(--outline)]"
            >
              {LOCALES.map((item) => {
                const active = locale === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLocale(item.code)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[var(--surface)] text-[var(--primary)] shadow-xs'
                        : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Warm Dó Paper ⇄ Perfume River Night Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="cursor-pointer w-9 h-9 rounded-full flex items-center justify-center bg-[var(--surface-variant)] border border-[var(--outline)] text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => openDownloadFlow('any')}
              className="cursor-pointer hidden sm:inline-flex items-center justify-center rounded-full bg-[var(--primary)] px-5 py-2 text-sm font-semibold text-[var(--on-primary)] hover:opacity-95 transition-opacity"
            >
              {t.nav.getApp}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Bottom Floating Liquid Glass Sticky Download Pill (< sm) */}
      <div className="sm:hidden fixed bottom-3 left-3 right-3 z-40">
        <button
          type="button"
          onClick={() => openDownloadFlow('any')}
          className="cursor-pointer w-full rounded-full bg-[#1E2A2F] dark:bg-[#1B2528] border border-white/15 px-4 py-2.5 shadow-xl flex items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath('/brand/vivu-hero.webp')}
              alt="Vivu"
              width={36}
              height={36}
              className="w-9 h-9 object-contain shrink-0"
            />
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">
                {t.nav.getApp} · iOS & Android
              </p>
              <p className="text-[11px] text-[#9FB0B3] truncate">
                Huế · Hội An · Đà Nẵng
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#0B7A6F] dark:bg-[#3CC5B3] px-3.5 py-1.5 text-xs font-bold text-white dark:text-[#00201C] shrink-0">
            Free
          </span>
        </button>
      </div>
    </>
  );
}
