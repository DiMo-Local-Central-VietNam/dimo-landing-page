'use client';

import { useCallback, useEffect, useState } from 'react';
import { Maximize2, Volume2, X } from 'lucide-react';
import {
  SAMPLE_DISH_ORDERS,
  buildOrderPhrase,
  type SampleDishOrder,
} from '@/entities/dish-order';
import { usePreferences } from '@/features/preferences';
import { withBasePath } from '@/shared/config';

export function OrderCardPlayground() {
  const { locale, t } = usePreferences();
  const [selectedDishId, setSelectedDishId] = useState<string>(
    SAMPLE_DISH_ORDERS[0].id,
  );
  const [activeModIds, setActiveModIds] = useState<string[]>(
    SAMPLE_DISH_ORDERS[0].defaultModifierIds,
  );
  const [speaking, setSpeaking] = useState(false);
  const [fullscreenVendor, setFullscreenVendor] = useState(false);

  const dish: SampleDishOrder =
    SAMPLE_DISH_ORDERS.find((d) => d.id === selectedDishId) ??
    SAMPLE_DISH_ORDERS[0];

  const phrase = buildOrderPhrase(dish, activeModIds, locale);

  const handleSelectDish = (nextDish: SampleDishOrder) => {
    setSelectedDishId(nextDish.id);
    setActiveModIds(nextDish.defaultModifierIds);
  };

  const toggleModifier = (modId: string) => {
    setActiveModIds((prev) =>
      prev.includes(modId) ? prev.filter((id) => id !== modId) : [...prev, modId],
    );
  };

  const speakVietnamese = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(phrase.vietnamese);
    utterance.lang = 'vi-VN';
    utterance.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const viVoice = voices.find((v) => v.lang.toLowerCase().startsWith('vi'));
    if (viVoice) utterance.voice = viVoice;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }, [phrase.vietnamese]);

  useEffect(() => {
    if (!fullscreenVendor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenVendor(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreenVendor]);

  return (
    <>
      <div className="rounded-[28px] bg-[var(--surface)] border border-[var(--outline)] p-5 sm:p-7 flex flex-col justify-between">
        <div>
          {/* Dish Photo Header */}
          <div className="relative overflow-hidden rounded-2xl h-44 sm:h-48">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath(dish.image)}
              alt={dish.name}
              width={520}
              height={260}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <span className="absolute top-3 left-3 rounded-full bg-[#121A1C]/85 px-3 py-1 text-xs font-bold text-[#FFB571]">
              {t.interactive.orderFreeBadge}
            </span>
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between text-white">
              <div>
                <p className="font-serif text-xl font-semibold leading-tight">
                  {dish.name}
                </p>
                <p className="text-xs text-white/85 tabular-nums">
                  {dish.city} · Best {dish.bestHours}
                </p>
              </div>
            </div>
          </div>

          {/* Dish Selector Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {SAMPLE_DISH_ORDERS.map((item) => {
              const active = item.id === dish.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectDish(item)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                    active
                      ? 'bg-[var(--primary-container)] border-[var(--primary)] text-[var(--primary)]'
                      : 'bg-[var(--background)] border-[var(--outline)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>

          <h3 className="mt-4 font-serif text-xl sm:text-2xl font-semibold text-[var(--ink)]">
            {t.interactive.orderTitle}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] leading-snug">
            {t.interactive.orderSubtitle}
          </p>

          {/* Tactile Order Card Box */}
          <div className="mt-4 rounded-2xl bg-[var(--background)] border border-[var(--outline)] p-4 sm:p-5">
            <p className="text-lg sm:text-[21px] font-bold text-[var(--ink)] leading-snug">
              “{phrase.vietnamese}”
            </p>
            <p className="mt-1.5 text-xs font-medium text-[var(--primary)]">
              {phrase.phonetic}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
              {phrase.meaning}
            </p>

            {/* Interactive Customization Chips */}
            <div className="mt-4 flex flex-wrap gap-2">
              {dish.modifiers.map((mod) => {
                const active = activeModIds.includes(mod.id);
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => toggleModifier(mod.id)}
                    aria-pressed={active}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-[var(--primary-container)] border-[var(--primary)] text-[var(--primary)]'
                        : 'bg-[var(--surface)] border-[var(--outline)] text-[var(--ink)] hover:border-[var(--primary)]'
                    }`}
                  >
                    {mod.label[locale]}
                  </button>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setFullscreenVendor(true)}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-xs sm:text-sm font-bold text-[var(--on-primary)] hover:opacity-95 transition-opacity"
              >
                <Maximize2 className="w-4 h-4 shrink-0" />
                <span>{t.interactive.showVendorBtn}</span>
              </button>
              <button
                type="button"
                onClick={speakVietnamese}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--surface)] border border-[var(--outline)] px-4 py-3 text-xs sm:text-sm font-semibold text-[var(--ink)] hover:border-[var(--primary)] transition-colors"
              >
                <Volume2
                  className={`w-4 h-4 shrink-0 ${
                    speaking ? 'text-[var(--accent)] animate-pulse' : 'text-[var(--primary)]'
                  }`}
                />
                <span>
                  {speaking
                    ? t.interactive.playingAudioBtn
                    : t.interactive.playAudioBtn}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Fair Price Footer Note (Visible in traveler view, hidden in Show Vendor fullscreen!) */}
        <p className="mt-4 pt-3 border-t border-[var(--outline)] text-xs font-semibold text-[var(--primary)] tabular-nums">
          {t.interactive.fairPricePrefix} {dish.fairPrice} ·{' '}
          <span className="font-normal text-[var(--ink-muted)]">
            {t.interactive.knowBeforeYouGo}
          </span>
        </p>
      </div>

      {/* 12 Show Vendor Fullscreen Modal — Strictly Forced Light Mode (#FAF6EF / #FFFFFF) & Zero Prices Shown per Design System §5! */}
      {fullscreenVendor ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Show vendor fullscreen order card"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setFullscreenVendor(false)}
        >
          <div
            className="relative w-full max-w-2xl rounded-[32px] bg-[#FAF6EF] text-[#1E2A2F] border-2 border-[#E4DDD0] p-7 sm:p-12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[#5B6B70]">
                {dish.name}
              </span>
              <button
                type="button"
                onClick={() => setFullscreenVendor(false)}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF] border border-[#E4DDD0] px-4 py-2 text-xs font-bold text-[#1E2A2F]"
              >
                <X className="w-4 h-4" />
                <span>{t.interactive.closeBtn}</span>
              </button>
            </div>

            <p className="mt-8 mb-8 text-3xl sm:text-5xl font-bold tracking-tight text-[#1E2A2F] leading-tight">
              {phrase.vietnamese}
            </p>

            <div className="pt-5 border-t border-[#E4DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#5B6B70] max-w-md">
                {t.interactive.vendorModalHint}
              </p>
              <button
                type="button"
                onClick={speakVietnamese}
                className="cursor-pointer inline-flex items-center justify-center gap-2 rounded-full bg-[#0B7A6F] px-5 py-2.5 text-xs font-bold text-white shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.interactive.playAudioBtn}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
