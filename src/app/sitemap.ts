import type { MetadataRoute } from 'next';
import { SITE_CONFIG, withBasePath } from '@/shared/config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['/', '/hue/', '/hoi-an/', '/da-nang/', '/privacy/', '/terms/', '/support/'];
  return routes.map((route) => ({
    url: `${SITE_CONFIG.siteOrigin}${withBasePath(route)}`,
    lastModified: new Date('2026-12-17'),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1.0 : route.startsWith('/h') || route.startsWith('/d') ? 0.9 : 0.6,
  }));
}
