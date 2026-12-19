'use client';

import Link from 'next/link';
import { QRCodeSVG } from 'qrcode.react';
import { usePreferences } from '@/features/preferences';
import { SITE_CONFIG, withBasePath } from '@/shared/config';
import { DimoWordmark, IphoneMockup } from '@/shared/ui';

export function NightBannerAndFooter() {
  const { t, openDownloadFlow } = usePreferences();

  return (
    <>
      {/* Perfume River Night (#121A1C) Closing Web-to-App Section */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[32px] bg-[#121A1C] border border-[#2C3A3D] p-7 sm:p-12 lg:p-14">
            {/* Night Perfume River Watercolor Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-3/5 opacity-35"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath('/brand/hue-night.webp')}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#121A1C] via-[#121A1C]/75 to-transparent" />
            </div>

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3CC5B3]">
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#FFB571]"
                  />
                  <span>{t.nightBanner.eyebrow}</span>
                </div>

                <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-tight text-[#EEF2F1]">
                  <span className="block">{t.nightBanner.headlineLine1}</span>
                  <span className="block text-[#3CC5B3]">
                    {t.nightBanner.headlineAccent}
                  </span>
                </h2>

                <p className="mt-4 max-w-xl text-sm sm:text-base text-[#9FB0B3] leading-relaxed">
                  {t.nightBanner.body}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openDownloadFlow('ios')}
                    className="cursor-pointer rounded-2xl bg-[#3CC5B3] px-6 py-3.5 text-sm font-bold text-[#00201C] hover:opacity-92 transition-opacity"
                  >
                    App Store · iOS
                  </button>
                  <button
                    type="button"
                    onClick={() => openDownloadFlow('android')}
                    className="cursor-pointer rounded-2xl bg-[#1B2528] border border-[#2C3A3D] px-6 py-3.5 text-sm font-bold text-[#EEF2F1] hover:border-[#3CC5B3] transition-colors"
                  >
                    Google Play · Android
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex items-center justify-center lg:justify-end gap-5">
                {/* Dark QR Card */}
                <div className="hidden sm:flex flex-col items-center rounded-2xl bg-[#1B2528]/95 border border-[#2C3A3D] p-4 text-center">
                  <div className="rounded-xl bg-[#FAF6EF] p-2.5">
                    <QRCodeSVG
                      value="https://www.instagram.com/dimo.vivu"
                      size={108}
                      fgColor="#121A1C"
                      bgColor="#FAF6EF"
                    />
                  </div>
                  <p className="mt-3 text-xs font-bold text-[#EEF2F1]">
                    {t.nightBanner.qrLabel}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#FFB571]">
                    {SITE_CONFIG.socialHandle}
                  </p>
                </div>

                {/* Dark Mode iPhone Onboarding Render */}
                <div className="w-[196px] shrink-0">
                  <IphoneMockup
                    screenSrc="/renders/onboarding-dark.webp"
                    alt="DiMo Dark Mode Onboarding"
                    darkStatus
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* App Store 3.1.2 Compliant Editorial Footer */}
      <footer className="pb-24 sm:pb-14 pt-8 border-t border-[var(--outline)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <DimoWordmark height={26} withMascot />
              <p className="mt-3 text-xs sm:text-sm text-[var(--ink-muted)]">
                {t.footer.craftedIn}
              </p>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="mt-1 inline-block text-xs sm:text-sm font-medium text-[var(--primary)] hover:underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[var(--ink)]">
              <span className="text-xs font-semibold text-[var(--ink-muted)]">
                {t.footer.cityGuidesLabel}
              </span>
              <Link
                href="/hue"
                className="hover:text-[var(--primary)] transition-colors"
              >
                Huế
              </Link>
              <Link
                href="/hoi-an"
                className="hover:text-[var(--primary)] transition-colors"
              >
                Hội An
              </Link>
              <Link
                href="/da-nang"
                className="hover:text-[var(--primary)] transition-colors"
              >
                Đà Nẵng
              </Link>
              <span aria-hidden="true" className="text-[var(--outline)]">
                |
              </span>
              <Link
                href="/privacy"
                className="hover:text-[var(--primary)] transition-colors"
              >
                {t.footer.privacy}
              </Link>
              <Link
                href="/terms"
                className="hover:text-[var(--primary)] transition-colors"
              >
                {t.footer.terms}
              </Link>
              <Link
                href="/support"
                className="hover:text-[var(--primary)] transition-colors"
              >
                {t.footer.support}
              </Link>
              <a
                href="https://www.instagram.com/dimo.vivu"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[var(--primary)] hover:underline"
              >
                {SITE_CONFIG.socialHandle}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
