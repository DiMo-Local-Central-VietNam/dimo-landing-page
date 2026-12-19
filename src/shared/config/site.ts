const rawBase = process.env.NEXT_PUBLIC_BASE_PATH?.trim() ?? '';

export const BASE_PATH =
  rawBase && rawBase !== '/'
    ? rawBase.startsWith('/')
      ? rawBase.replace(/\/+$/, '')
      : `/${rawBase.replace(/\/+$/, '')}`
    : '';

export function withBasePath(assetPath: string): string {
  if (!assetPath) return BASE_PATH || '/';
  if (/^(https?:|mailto:|tel:|data:)/.test(assetPath)) return assetPath;
  const clean = assetPath.startsWith('/') ? assetPath : `/${assetPath}`;
  return `${BASE_PATH}${clean}`;
}

export const SITE_CONFIG = {
  name: 'DiMo – Huế, Đà Nẵng, Hội An',
  shortName: 'DiMo',
  subtitle: 'Local-verified trip plans',
  brandPromise: 'No one pays to be listed on DiMo.',
  socialHandle: '@dimo.vivu',
  siteOrigin:
    process.env.NEXT_PUBLIC_SITE_ORIGIN?.replace(/\/+$/, '') ||
    'https://dimo-local-central-vietnam.github.io',
  iosStoreUrl: process.env.NEXT_PUBLIC_IOS_STORE_URL?.trim() || '',
  androidStoreUrl: process.env.NEXT_PUBLIC_ANDROID_STORE_URL?.trim() || '',
  supportEmail: 'dimo.vivu.support@gmail.com',
  socials: [
    {
      platform: 'TikTok',
      handle: '@dimo.vivu',
      url: 'https://www.tiktok.com/@dimo.vivu',
    },
    {
      platform: 'Instagram',
      handle: '@dimo.vivu',
      url: 'https://www.instagram.com/dimo.vivu',
    },
    {
      platform: 'Facebook',
      handle: '@dimo.vivu',
      url: 'https://www.facebook.com/dimo.vivu',
    },
    {
      platform: 'YouTube',
      handle: '@dimo.vivu',
      url: 'https://www.youtube.com/@dimo.vivu',
    },
  ],
} as const;
