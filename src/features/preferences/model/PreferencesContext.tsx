'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { SITE_CONFIG } from '@/shared/config';
import {
  TRANSLATIONS,
  type Locale,
  type TranslationDictionary,
} from '@/shared/i18n';

export type StoreTarget = 'ios' | 'android' | 'any';

interface PreferencesContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDictionary;
  isDark: boolean;
  toggleTheme: () => void;
  modalOpen: boolean;
  modalPlatform: StoreTarget;
  openDownloadFlow: (platform?: StoreTarget) => void;
  closeModal: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [isDark, setIsDark] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPlatform, setModalPlatform] = useState<StoreTarget>('any');

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem('dimo_locale') as Locale | null;
      if (savedLocale && (savedLocale === 'en' || savedLocale === 'vi' || savedLocale === 'fr')) {
        setLocaleState(savedLocale);
      } else {
        const navLang = navigator.language.toLowerCase();
        if (navLang.startsWith('vi')) setLocaleState('vi');
        else if (navLang.startsWith('fr')) setLocaleState('fr');
      }

      const savedTheme = window.localStorage.getItem('dimo_theme');
      const prefersDark =
        savedTheme === 'dark' ||
        (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches && false);
      setIsDark(prefersDark);
      document.documentElement.classList.toggle('dark', prefersDark);
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem('dimo_locale', next);
      document.documentElement.lang = next;
    } catch {
      // Ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        window.localStorage.setItem('dimo_theme', next ? 'dark' : 'light');
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const openDownloadFlow = useCallback((platform: StoreTarget = 'any') => {
    if (platform === 'ios' && SITE_CONFIG.iosStoreUrl) {
      window.open(SITE_CONFIG.iosStoreUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (platform === 'android' && SITE_CONFIG.androidStoreUrl) {
      window.open(SITE_CONFIG.androidStoreUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    if (platform === 'any' && (SITE_CONFIG.iosStoreUrl || SITE_CONFIG.androidStoreUrl)) {
      const ua = navigator.userAgent.toLowerCase();
      const targetUrl =
        /android/.test(ua) && SITE_CONFIG.androidStoreUrl
          ? SITE_CONFIG.androidStoreUrl
          : SITE_CONFIG.iosStoreUrl || SITE_CONFIG.androidStoreUrl;
      if (targetUrl) {
        window.open(targetUrl, '_blank', 'noopener,noreferrer');
        return;
      }
    }
    setModalPlatform(platform);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => setModalOpen(false), []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      locale,
      setLocale,
      t: TRANSLATIONS[locale],
      isDark,
      toggleTheme,
      modalOpen,
      modalPlatform,
      openDownloadFlow,
      closeModal,
    }),
    [
      locale,
      setLocale,
      isDark,
      toggleTheme,
      modalOpen,
      modalPlatform,
      openDownloadFlow,
      closeModal,
    ],
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error('usePreferences must be used inside PreferencesProvider');
  }
  return ctx;
}
