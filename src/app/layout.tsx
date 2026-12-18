import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Lora } from 'next/font/google';
import { PreferencesProvider } from '@/features/preferences';
import { SITE_CONFIG, withBasePath } from '@/shared/config';
import './globals.css';

const lora = Lora({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-lora',
  display: 'swap',
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-bvp',
  display: 'swap',
});

const fullSiteUrl = `${SITE_CONFIG.siteOrigin}${withBasePath('/')}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteOrigin),
  title: {
    default: 'DiMo – Huế, Đà Nẵng, Hội An | Local-Verified Trip Plans',
    template: '%s | DiMo',
  },
  description:
    'Walk Huế, Hội An & Đà Nẵng with a local. Golden-hour routes, fair street food prices, 100% free Vietnamese Order Cards, and rain-ready indoor swaps. No one pays to be listed on DiMo.',
  keywords: [
    'Huế travel guide',
    'Hội An itinerary',
    'Đà Nẵng local food',
    'visiter Hué quand il pleut',
    'du lịch Huế tự túc',
    'Bún Bò Huế fair price',
    'DiMo',
    '@dimo.vivu',
  ],
  icons: {
    icon: withBasePath('/favicon.png'),
    apple: withBasePath('/apple-touch-icon.png'),
  },
  openGraph: {
    type: 'website',
    url: fullSiteUrl,
    siteName: SITE_CONFIG.name,
    title: 'DiMo – Huế, Đà Nẵng, Hội An | Walk Central Vietnam With a Local',
    description:
      'No one pays to be listed on DiMo. Golden-hour routes, rain-ready swaps, fair local prices & free Vietnamese Order Cards.',
    images: [
      {
        url: withBasePath('/brand/og-cover.png'),
        width: 1200,
        height: 630,
        alt: 'DiMo – Huế, Đà Nẵng, Hội An',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DiMo – Huế, Đà Nẵng, Hội An',
    description:
      'No one pays to be listed on DiMo. Local-verified routes for Central Vietnam (@dimo.vivu).',
    images: [withBasePath('/brand/og-cover.png')],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const appJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: SITE_CONFIG.name,
    operatingSystem: 'iOS, Android',
    applicationCategory: 'TravelApplication',
    description:
      'Local-verified trip plans, fair street food prices, rain-ready indoor swaps, and free Vietnamese Order Cards for Huế, Đà Nẵng, and Hội An.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <html lang="en" className={`${lora.variable} ${beVietnamPro.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }}
        />
        <PreferencesProvider>{children}</PreferencesProvider>
      </body>
    </html>
  );
}
