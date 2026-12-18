'use client';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { EarlyAccessModal } from '@/features/early-access-modal';
import { SITE_CONFIG } from '@/shared/config';
import { GlassNavbar } from '@/widgets/glass-navbar';
import { NightBannerAndFooter } from '@/widgets/night-cta-and-footer';

export function PrivacyPolicyView() {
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
              Effective Date: December 2026 · Bundle ID: com.bhstudio.dimo
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight">
              Privacy Policy — DiMo
            </h1>
            <p className="mt-2 text-[var(--ink-muted)]">
              DiMo (“we”, “our”, or “the App”) is a local-verified travel companion for Huế, Đà Nẵng, and Hội An. We collect the minimum data needed to run your itinerary and never sell personal data or run cross-app ad tracking.
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              1. Offline-First Local Storage (No Account Required)
            </h2>
            <p className="text-[var(--ink-muted)]">
              You can browse curated local routes, Explore maps, fair price guides, and Vietnamese Order Cards without creating an account. Your saved bookmarks, language preference, theme mode, and draft itineraries are stored locally on your device using SQLite and platform preferences.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              2. Google Gemini AI Route Polish (Apple Guideline 5.1.2(i) Disclosure)
            </h2>
            <p className="text-[var(--ink-muted)]">
              When you explicitly grant consent on the in-app Gemini Consent sheet to polish a personalized trip plan, DiMo sends <strong>only anonymous trip parameters</strong> (selected cities, number of days, travel mood tags, pace, budget tier, and dietary tags) to Google Gemini via our backend proxy.
            </p>
            <ul className="list-disc pl-5 text-[var(--ink-muted)] space-y-1">
              <li>
                <strong>Your name, email address, user ID, and GPS coordinates are never sent to Google Gemini.</strong>
              </li>
              <li>
                Prompts are never used for advertising profiling. You can disable Gemini AI polish at any time in <em>Account &amp; Settings → AI &amp; Offline</em> and continue using DiMo’s deterministic offline rule engine.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              3. Location Data (While Using the App Only)
            </h2>
            <p className="text-[var(--ink-muted)]">
              If you tap “Nearest local stall” or center the Explore map on your position, DiMo requests foreground location permission solely to calculate distance on your device. Precise GPS coordinates are never stored on our servers or shared with third parties.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              4. Optional Sign-In (Sign in with Apple &amp; Google) &amp; Cloud Sync
            </h2>
            <p className="text-[var(--ink-muted)]">
              Signing in is optional and requested only when you sync saved trips across devices or purchase a DiMo Pass so your entitlement can be restored on any iOS or Android device. Authentication and trip sync are hosted on Google Firebase (`asia-southeast1`) with encryption in transit and at rest.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              5. Weather, Payments &amp; Third-Party Services
            </h2>
            <ul className="list-disc pl-5 text-[var(--ink-muted)] space-y-1">
              <li>
                <strong>Open-Meteo Weather API:</strong> Queries fixed city-center coordinates for Huế, Hội An, and Đà Nẵng (never your personal GPS) to power hourly rain forecasts.
              </li>
              <li>
                <strong>Apple App Store / Google Play Billing:</strong> All in-app purchases (`14-Day Trip Pass` and `Slow Traveler Annual`) are processed directly by Apple or Google. DiMo never receives or stores your payment card details.
              </li>
              <li>
                <strong>External Accommodation Links (Agoda):</strong> Curated stays include an explicit <em>“View on Agoda · You’ll book on Agoda”</em> button that opens Agoda in an external browser only when tapped.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-xl font-semibold">
              6. In-App Account &amp; Data Deletion (Apple Guideline 5.1.1(v))
            </h2>
            <p className="text-[var(--ink-muted)]">
              If you have signed in, you can permanently delete your account and all associated cloud-synced trips, preferences, and entitlement records directly inside the app at any time via <strong>Account &amp; Settings → Delete Account</strong> (two-step confirmation), or by emailing{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-[var(--primary)] font-semibold underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2 pt-4 border-t border-[var(--outline)]">
            <h2 className="font-serif text-xl font-semibold">7. Contact Us</h2>
            <p className="text-[var(--ink-muted)]">
              Questions about privacy or data requests: contact us at{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="text-[var(--primary)] font-semibold underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{' '}
              or via {SITE_CONFIG.socialHandle}.
            </p>
          </section>
        </article>
      </main>
      <NightBannerAndFooter />
      <EarlyAccessModal />
    </div>
  );
}
