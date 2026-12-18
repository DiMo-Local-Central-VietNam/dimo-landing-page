'use client';

import Link from 'next/link';
import { ArrowLeft, Mail, MessageCircle, RefreshCw, ShieldCheck, Trash2 } from 'lucide-react';
import { EarlyAccessModal } from '@/features/early-access-modal';
import { SITE_CONFIG } from '@/shared/config';
import { GlassNavbar } from '@/widgets/glass-navbar';
import { NightBannerAndFooter } from '@/widgets/night-cta-and-footer';

export function SupportHubView() {
  return (
    <div className="min-h-screen paper-grain">
      <GlassNavbar />
      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to DiMo Home</span>
        </Link>

        <div className="mt-6 rounded-[28px] bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-10">
          <p className="text-xs font-bold text-[var(--primary)]">
            Official App Support · Huế, Đà Nẵng &amp; Hội An
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink)]">
            How can Vivu &amp; our Huế team help?
          </h1>
          <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)] max-w-2xl">
            Whether you need help restoring a DiMo Pass, deleting your account, or reporting a street stall that changed hours, reach us directly below.
          </p>

          {/* Direct Contact Cards */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}?subject=DiMo%20App%20Support`}
              className="rounded-2xl bg-[var(--background)] border border-[var(--outline)] p-5 flex items-start gap-4 hover:border-[var(--primary)] transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-[var(--primary-container)] text-[var(--primary)] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-bold text-base text-[var(--ink)]">
                  Email Traveler Support
                </h2>
                <p className="text-xs sm:text-sm text-[var(--primary)] font-semibold mt-0.5">
                  {SITE_CONFIG.supportEmail}
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Replies within 24 hours (GMT+7 Huế time).
                </p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/dimo.vivu"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-[var(--background)] border border-[var(--outline)] p-5 flex items-start gap-4 hover:border-[var(--primary)] transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-[var(--primary-container)] text-[var(--primary)] flex items-center justify-center shrink-0">
                <MessageCircle className="w-5 h-5" />
              </span>
              <div>
                <h2 className="font-bold text-base text-[var(--ink)]">
                  Quick Field Help &amp; Outdated Info
                </h2>
                <p className="text-xs sm:text-sm text-[var(--primary)] font-semibold mt-0.5">
                  {SITE_CONFIG.socialHandle} (Instagram / TikTok / Facebook)
                </p>
                <p className="text-xs text-[var(--ink-muted)] mt-1">
                  Spot a closed stall or new price? DM us or tap “Report outdated info” inside the app.
                </p>
              </div>
            </a>
          </div>

          {/* Self-Service Guides */}
          <div className="mt-10 space-y-4">
            <h2 className="font-serif text-2xl font-semibold text-[var(--ink)]">
              Quick Self-Service Guides
            </h2>

            <div className="rounded-2xl bg-[var(--background)] border border-[var(--outline)] p-5 flex items-start gap-3.5">
              <RefreshCw className="w-5 h-5 text-[var(--primary)] mt-0.5 shrink-0" />
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[var(--ink)]">
                  How to Restore Your DiMo Pass on a New Phone
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                  Open DiMo → tap the top-right Profile icon (<em>Account &amp; Settings</em>) → sign in with the same Apple or Google account used at purchase → tap <strong>Restore Purchases</strong>.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--background)] border border-[var(--outline)] p-5 flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[var(--primary)] mt-0.5 shrink-0" />
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[var(--ink)]">
                  How to Turn Off Google Gemini AI Route Polish
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                  Open <em>Account &amp; Settings → AI &amp; Offline</em> and toggle off <strong>Google Gemini route polish</strong>. DiMo will generate routes 100% locally on your device.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[var(--background)] border border-[var(--outline)] p-5 flex items-start gap-3.5">
              <Trash2 className="w-5 h-5 text-[#D64545] mt-0.5 shrink-0" />
              <div>
                <h3 className="font-bold text-sm sm:text-base text-[var(--ink)]">
                  How to Delete Your Account &amp; Cloud Data
                </h3>
                <p className="text-xs sm:text-sm text-[var(--ink-muted)] mt-1 leading-relaxed">
                  Open <em>Account &amp; Settings</em> → scroll to the bottom → tap <strong>Delete Account</strong> and confirm. All cloud-synced trips and account records are permanently erased immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <NightBannerAndFooter />
      <EarlyAccessModal />
    </div>
  );
}
