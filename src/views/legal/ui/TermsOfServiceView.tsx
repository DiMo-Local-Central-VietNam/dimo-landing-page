'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { EarlyAccessModal } from '@/features/early-access-modal';
import { SITE_CONFIG } from '@/shared/config';
import { GlassNavbar } from '@/widgets/glass-navbar';
import { NightBannerAndFooter } from '@/widgets/night-cta-and-footer';

export function TermsOfServiceView() {
  return (
    <div className="min-h-screen paper-grain">
      <GlassNavbar />
      <main className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to DiMo Home</span>
        </Link>

        <article className="mt-6 rounded-[28px] bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-10 space-y-6 text-sm sm:text-base text-[var(--ink)] leading-relaxed">
          <div>
            <p className="text-xs font-bold text-[var(--primary)]">
              Effective Date: December 2026 · App Store Guideline 3.1.2 Terms
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
              Terms of Service — DiMo
            </h1>
            <p className="mt-2 text-[var(--ink-muted)]">
              By downloading or using DiMo – Huế, Đà Nẵng, Hội An, you agree to these Terms of Service.
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              1. Editorial Independence Promise
            </h2>
            <p className="text-[var(--ink-muted)]">
              <strong>No one pays to be listed on DiMo.</strong> Restaurants, sights, craft workshops, and stays cannot buy rankings or paid reviews. Street food prices, opening hours, and ticket fees are surveyed in good faith as local reference ranges and may vary slightly by season or stall.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              2. DiMo Pass In-App Purchases &amp; Subscriptions
            </h2>
            <ul className="list-disc pl-5 text-[var(--ink-muted)] space-y-1.5">
              <li>
                <strong>14-Day Central Vietnam Trip Pass ($5.99 USD or local equivalent):</strong> A <em>Non-Renewing</em> one-time pass granting 14 consecutive days of unlimited AI trip plans, full high-resolution offline bundles, all Vivu audio stories, automatic Rain Mode rescheduling, and an ad-free experience. <strong>It never auto-renews.</strong>
              </li>
              <li>
                <strong>Slow Traveler Annual ($19.99 USD/year or local equivalent):</strong> An <em>Auto-Renewable</em> annual subscription billed to your Apple ID or Google Play account at confirmation of purchase. Automatically renews unless canceled at least 24 hours before the end of the current period in your Apple ID / Google Play Subscription Settings.
              </li>
              <li>
                <strong>Restore Purchases &amp; Refunds:</strong> You can restore purchases anytime via <em>Account &amp; Settings → Restore Purchases</em>. Refunds are handled directly by Apple App Store or Google Play under their standard store policies.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              3. External Accommodation Bookings (Apple 3.1.3(e))
            </h2>
            <p className="text-[var(--ink-muted)]">
              Curated stays link out to Agoda with clear disclosure (<em>“View on Agoda · You’ll book on Agoda”</em>). Any reservation, payment, cancellation, or customer service for accommodation is governed solely by your agreement with Agoda and the property. DiMo may earn a standard affiliate commission at zero extra cost to you, and commission potential never influences which stays pass our field inspection.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              4. Photography &amp; Open-License Attribution
            </h2>
            <p className="text-[var(--ink-muted)]">
              Original DiMo illustrations, Mascot Vivu artwork, custom vector wordmarks, and Vivu narratives are copyright © 2026 DiMo. Third-party place and dish photographs sourced from Wikimedia Commons are used strictly under their respective open licenses (<code>CC0</code>, <code>Public Domain</code>, <code>CC BY</code>, <code>CC BY-SA</code>) with full author, license, and source URL attribution displayed on every detail view.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              5. Travel Safety &amp; Limitation of Liability
            </h2>
            <p className="text-[var(--ink-muted)]">
              Weather conditions, road access (such as Hải Vân Pass or flooded riverside lanes during heavy Central Vietnam rain), and food allergens (peanuts, shrimp paste, shellfish) require personal verification on site. Always confirm severe food allergies directly with the vendor even when showing a DiMo Order Card.
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-[var(--outline)]">
            <h2 className="font-serif text-xl font-semibold">6. Contact</h2>
            <p className="text-[var(--ink-muted)]">
              For legal or billing questions, email{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-[var(--primary)] font-semibold underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{' '}
              or visit our{' '}
              <Link href="/support" className="text-[var(--primary)] font-semibold underline">
                Support Hub
              </Link>
              .
            </p>
          </section>
        </article>
      </main>
      <NightBannerAndFooter />
      <EarlyAccessModal />
    </div>
  );
}
