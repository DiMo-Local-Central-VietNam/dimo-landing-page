'use client';

import Link from 'next/link';
import { ArrowLeft, CloudRain, Clock, ExternalLink } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { CITY_GUIDES, type CityGuideDocument } from '@/entities/city-guide';
import { EarlyAccessModal } from '@/features/early-access-modal';
import { OrderCardPlayground } from '@/features/order-card-playground';
import { usePreferences } from '@/features/preferences';
import { SITE_CONFIG, withBasePath } from '@/shared/config';
import { GoldSealBadge } from '@/shared/ui';
import { GlassNavbar } from '@/widgets/glass-navbar';
import { NightBannerAndFooter } from '@/widgets/night-cta-and-footer';

export function CityGuideView({ city }: { city: CityGuideDocument }) {
  const { openDownloadFlow } = usePreferences();

  return (
    <div className="min-h-screen paper-grain">
      <GlassNavbar />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {/* Breadcrumb & City Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to DiMo Home</span>
          </Link>

          <div className="inline-flex items-center gap-1.5">
            {CITY_GUIDES.map((item) => {
              const active = item.slug === city.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold border transition-colors ${
                    active
                      ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--on-primary)]'
                      : 'bg-[var(--surface)] border-[var(--outline)] text-[var(--ink)] hover:border-[var(--primary)]'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Full-Bleed City Hero */}
        <div className="relative overflow-hidden rounded-[30px] h-[340px] sm:h-[420px] border border-[var(--outline)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(city.heroImage)}
            alt={`${city.name} local travel guide`}
            width={1200}
            height={520}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1618]/92 via-[#0E1618]/40 to-transparent" />

          <div className="absolute top-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
            <GoldSealBadge label="Verified by DiMo · Nov 2026" />
            <span className="rounded-full bg-[#EEF2F8]/95 px-3.5 py-1.5 text-xs font-bold text-[#4A6FA5]">
              {city.cardStats}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight">
              {city.name} — Walked at the Right Hour
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-white/85">
              {SITE_CONFIG.brandPromise} · Visited in person by locals.
            </p>
            <a
              href={city.heroPhotoLicenseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] text-white/70 hover:text-white"
            >
              <span>Photo: {city.heroPhotoCredit}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* 2-Column Editorial + Sticky Conversion Layout */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Columns */}
          <div className="lg:col-span-8 space-y-10">
            {/* Editorial Intro + Rain Banner */}
            <section className="rounded-[26px] bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-8">
              <div className="rounded-2xl bg-[var(--rain-container)] border border-[var(--rain)]/30 px-4 py-3 flex items-center gap-3 text-xs sm:text-sm font-semibold text-[var(--rain)] mb-5">
                <CloudRain className="w-5 h-5 shrink-0" />
                <span>{city.weatherNote}</span>
              </div>
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-[var(--ink)]">
                {city.editorialIntro}
              </p>
            </section>

            {/* Golden-Hour Windows */}
            <section>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                Best Golden-Hour Windows in {city.name}
              </h2>
              <div className="mt-5 space-y-4">
                {city.goldenHourTips.map((tip) => (
                  <div
                    key={tip.place}
                    className="rounded-2xl bg-[var(--surface)] border border-[var(--outline)] p-4 sm:p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath(tip.image)}
                      alt={tip.place}
                      width={120}
                      height={120}
                      loading="lazy"
                      className="w-full sm:w-28 h-40 sm:h-28 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{tip.window}</span>
                      </div>
                      <h3 className="mt-1 text-lg font-bold text-[var(--ink)]">
                        {tip.place}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--ink-muted)] leading-relaxed">
                        {tip.note}
                      </p>
                      <p className="mt-1.5 text-[11px] text-[var(--ink-muted)]">
                        Photo: {tip.credit}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 2026 Fair Street Price Reference Table */}
            <section className="rounded-[26px] bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--ink)]">
                2026 {city.name} Fair Street Price Guide
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                Know the fair price before you go — surveyed at neighborhood stalls where residents eat.
              </p>

              <div className="mt-5 divide-y divide-[var(--outline)]">
                {city.fairPrices.map((row) => (
                  <div
                    key={row.item}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="font-bold text-sm sm:text-base text-[var(--ink)]">
                        {row.item}
                      </p>
                      <p className="text-xs text-[var(--ink-muted)] mt-0.5">
                        {row.bestTimeOrTip}
                      </p>
                    </div>
                    <span className="self-start sm:self-auto rounded-full bg-[var(--primary-container)] px-3.5 py-1 text-xs sm:text-sm font-bold text-[var(--primary)] tabular-nums shrink-0">
                      {row.fairRangeVnd}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Rainy Afternoon Backups */}
            <section className="rounded-[26px] bg-[var(--rain-container)] border border-[var(--rain)]/30 p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[var(--ink)]">
                Rain-Ready Indoor Swaps in {city.name}
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {city.rainBackups.map((rb) => (
                  <div
                    key={rb.name}
                    className="rounded-2xl bg-[var(--surface)] border border-[var(--outline)] p-4"
                  >
                    <p className="font-bold text-sm text-[var(--ink)]">
                      {rb.name}
                    </p>
                    <p className="text-xs font-semibold text-[var(--rain)] mt-0.5">
                      {rb.area}
                    </p>
                    <p className="text-xs text-[var(--ink-muted)] mt-2 leading-relaxed">
                      {rb.whyItWorksInRain}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* FAQ Section */}
            <section className="rounded-[26px] bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-[var(--ink)]">
                Frequently Asked Questions · {city.name}
              </h2>
              <div className="mt-5 space-y-5">
                {city.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="pb-5 last:pb-0 border-b last:border-b-0 border-[var(--outline)]"
                  >
                    <h3 className="font-bold text-base text-[var(--ink)]">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Sticky App Handoff + Live Order Card */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-[26px] bg-[var(--primary-container)] border-2 border-[var(--primary)] p-6 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath('/brand/vivu-hero.webp')}
                alt="Vivu"
                width={76}
                height={76}
                className="mx-auto object-contain"
              />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[var(--ink)]">
                Take {city.name} Offline
              </h3>
              <p className="mt-1.5 text-xs sm:text-sm text-[var(--ink-muted)]">
                Offline GPS map, Vivu audio stories, rain swap alerts, and 43+ free Order Cards.
              </p>
              <div className="my-4 inline-block rounded-2xl bg-white p-3 border border-[#E4DDD0]">
                <QRCodeSVG
                  value="https://www.instagram.com/dimo.vivu"
                  size={120}
                  fgColor="#0B7A6F"
                  bgColor="#FFFFFF"
                />
              </div>
              <button
                type="button"
                onClick={() => openDownloadFlow('any')}
                className="cursor-pointer w-full rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-bold text-[var(--on-primary)] hover:opacity-95 transition-opacity"
              >
                Get DiMo Free · iOS & Android
              </button>
            </div>

            <OrderCardPlayground />
          </aside>
        </div>
      </main>

      <NightBannerAndFooter />
      <EarlyAccessModal />
    </div>
  );
}
