'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { Check, ExternalLink, Smartphone, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { usePreferences } from '@/features/preferences';
import { SITE_CONFIG, withBasePath } from '@/shared/config';

export function EarlyAccessModal() {
  const { modalOpen, modalPlatform, closeModal, t } = usePreferences();
  const [selectedPlatform, setSelectedPlatform] = useState<'ios' | 'android'>('ios');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (modalPlatform === 'android') setSelectedPlatform('android');
    else setSelectedPlatform('ios');
  }, [modalPlatform]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen, closeModal]);

  if (!modalOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const existing = JSON.parse(
        window.localStorage.getItem('dimo_early_access') || '[]',
      ) as Array<Record<string, string>>;
      existing.push({
        email: email.trim(),
        platform: selectedPlatform,
        timestamp: new Date().toISOString(),
      });
      window.localStorage.setItem('dimo_early_access', JSON.stringify(existing));
    } catch {
      // Ignore storage error
    }
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="early-access-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-lg rounded-[28px] bg-[var(--surface)] border border-[var(--outline)] p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeModal}
          aria-label={t.interactive.closeBtn}
          className="cursor-pointer absolute top-5 right-5 w-10 h-10 rounded-full flex items-center justify-center bg-[var(--surface-variant)] text-[var(--ink)] hover:opacity-80 transition-opacity"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath('/brand/vivu-hero.webp')}
            alt="Vivu"
            width={56}
            height={56}
            className="object-contain"
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-[var(--primary-container)] px-3.5 py-1 text-xs font-bold text-[var(--primary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            {t.earlyAccessModal.badge}
          </span>
        </div>

        <h3
          id="early-access-title"
          className="font-serif text-2xl sm:text-[28px] font-semibold tracking-tight text-[var(--ink)] leading-snug"
        >
          {t.earlyAccessModal.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--ink-muted)] leading-relaxed">
          {t.earlyAccessModal.description}
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              {(['ios', 'android'] as const).map((plat) => {
                const active = selectedPlatform === plat;
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => setSelectedPlatform(plat)}
                    className={`cursor-pointer flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold border transition-colors ${
                      active
                        ? 'bg-[var(--primary-container)] border-[var(--primary)] text-[var(--primary)]'
                        : 'bg-[var(--background)] border-[var(--outline)] text-[var(--ink)]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>
                      {plat === 'ios'
                        ? t.earlyAccessModal.platformIos
                        : t.earlyAccessModal.platformAndroid}
                    </span>
                  </button>
                );
              })}
            </div>

            <div>
              <label htmlFor="early-access-email" className="sr-only">
                Email
              </label>
              <input
                id="early-access-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.earlyAccessModal.emailPlaceholder}
                className="w-full rounded-2xl bg-[var(--background)] border border-[var(--outline)] px-4 py-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]"
              />
            </div>

            <button
              type="submit"
              className="cursor-pointer w-full rounded-full bg-[var(--primary)] px-6 py-3.5 text-sm font-bold text-[var(--on-primary)] hover:opacity-95 transition-opacity"
            >
              {t.earlyAccessModal.submitBtn}
            </button>
          </form>
        ) : (
          <div className="mt-6 rounded-2xl bg-[var(--primary-container)] border border-[var(--primary)]/30 p-5">
            <div className="flex items-center gap-2 text-[var(--primary)] font-bold text-base">
              <Check className="w-5 h-5" />
              <span>{t.earlyAccessModal.submittedTitle}</span>
            </div>
            <p className="mt-1.5 text-sm text-[var(--ink)] leading-relaxed">
              {t.earlyAccessModal.submittedBody}
            </p>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-[var(--outline)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-2 border border-[var(--outline)] shrink-0">
              <QRCodeSVG
                value="https://www.instagram.com/dimo.vivu"
                size={54}
                fgColor="#0B7A6F"
                bgColor="#FFFFFF"
              />
            </div>
            <div className="text-xs">
              <p className="font-bold text-[var(--ink)]">{SITE_CONFIG.socialHandle}</p>
              <p className="text-[var(--ink-muted)]">
                TikTok · Instagram · Facebook · YouTube
              </p>
            </div>
          </div>
          <a
            href="https://www.instagram.com/dimo.vivu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--outline)] px-4 py-2 text-xs font-semibold text-[var(--primary)] hover:bg-[var(--primary-container)] transition-colors"
          >
            <span>{t.earlyAccessModal.followVivuCta}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
