import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CITY_GUIDES, getCityGuideBySlug } from '@/entities/city-guide';
import { withBasePath } from '@/shared/config';
import { CityGuideView } from '@/views/city-guide';

export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_GUIDES.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const doc = getCityGuideBySlug(slug);
  if (!doc) return {};

  return {
    title: doc.seoTitle,
    description: doc.seoDescription,
    openGraph: {
      title: doc.seoTitle,
      description: doc.seoDescription,
      images: [withBasePath(doc.heroImage)],
    },
  };
}

export default async function CityGuidePage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const doc = getCityGuideBySlug(slug);
  if (!doc) notFound();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: doc.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <CityGuideView city={doc} />
    </>
  );
}
