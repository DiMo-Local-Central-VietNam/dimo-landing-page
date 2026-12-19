import { describe, expect, it } from 'vitest';
import { CITY_GUIDES, getCityGuideBySlug } from '@/entities/city-guide';
import { SAMPLE_DISH_ORDERS, buildOrderPhrase } from '@/entities/dish-order';
import { SAMPLE_CITY_ROUTES } from '@/entities/route-stop';
import { SITE_CONFIG, withBasePath } from '@/shared/config';
import { TRANSLATIONS } from '@/shared/i18n';

describe('DiMo Landing Page Domain & Brand Guardrails', () => {
  it('enforces @dimo.vivu handle, support email, and brand promise across all locales', () => {
    expect(SITE_CONFIG.socialHandle).toBe('@dimo.vivu');
    expect(SITE_CONFIG.supportEmail).toBe('dimo.vivu.support@gmail.com');
    expect(SITE_CONFIG.brandPromise).toBe('No one pays to be listed on DiMo.');
    expect(TRANSLATIONS.en.hero.promise).toBe('No one pays to be listed on DiMo.');
    expect(TRANSLATIONS.vi.hero.promise).toBe('Không ai trả tiền để được lên DiMo.');
  });

  it('preserves Vietnamese proper-noun diacritics across EN, VI, and FR', () => {
    for (const locale of ['en', 'vi', 'fr'] as const) {
      expect(TRANSLATIONS[locale].hero.regionPill).toContain('Huế');
      expect(TRANSLATIONS[locale].hero.regionPill).toContain('Hội An');
      expect(TRANSLATIONS[locale].hero.regionPill).toContain('Đà Nẵng');
    }
  });

  it('builds dynamic Vietnamese Order Card phrases cleanly with and without modifiers', () => {
    const bunBo = SAMPLE_DISH_ORDERS[0];
    const plain = buildOrderPhrase(bunBo, [], 'en');
    expect(plain.vietnamese).toBe('Cho em một tô bún bò tái nạm.');

    const customized = buildOrderPhrase(
      bunBo,
      ['less-spicy', 'no-blood-cake'],
      'en',
    );
    expect(customized.vietnamese).toBe(
      'Cho em một tô bún bò tái nạm, ít cay, không tiết.',
    );
    expect(customized.phonetic).toContain('eet kai, khohm tee-et');
    expect(customized.meaning).toContain('less spicy, no blood cake');
  });

  it('provides indoor Rain Swap replacements for all 3 Central Vietnam cities', () => {
    for (const slug of ['hue', 'hoi-an', 'da-nang'] as const) {
      const route = SAMPLE_CITY_ROUTES[slug];
      const rainStop = route.stops.find((s) => s.isRainSensitive);
      expect(rainStop).toBeDefined();
      expect(rainStop?.rainReplacement?.title.length).toBeGreaterThan(5);
    }
  });

  it('resolves all 3 SEO city guides and formats static paths cleanly', () => {
    expect(CITY_GUIDES).toHaveLength(3);
    expect(getCityGuideBySlug('hue')?.name).toBe('Huế');
    expect(getCityGuideBySlug('hoi-an')?.name).toBe('Hội An');
    expect(getCityGuideBySlug('da-nang')?.name).toBe('Đà Nẵng');
    expect(withBasePath('/brand/vivu-hero.webp')).toMatch(/\/brand\/vivu-hero\.webp$/);
    expect(withBasePath('https://www.instagram.com/dimo.vivu')).toBe(
      'https://www.instagram.com/dimo.vivu',
    );
  });
});
