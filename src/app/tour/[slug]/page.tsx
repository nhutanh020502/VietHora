import type { Metadata } from 'next';
import { Suspense } from 'react';
import { fetchTourBySlugFromDb } from '@/lib/supabaseServer';
import TourPageClient from './TourPageClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = await fetchTourBySlugFromDb(slug);

  if (!tour) {
    return {
      title: 'Chi tiết Tour | VIEHORA TRAVEL',
      description: 'Khám phá các hành trình du lịch Việt Nam trọn gói cùng VIEHORA TRAVEL.',
    };
  }

  const title = tour.seoTitle || `${tour.title} | VIEHORA TRAVEL`;
  const description = tour.seoDescription || tour.summary;
  const keywords = tour.seoKeywords && tour.seoKeywords.length > 0
    ? tour.seoKeywords
    : [tour.destination, `tour ${tour.destination}`, tour.categoryName, 'VIEHORA TRAVEL', 'du lịch Việt Nam'];

  const shareImage = tour.seoImage || tour.image;
  const imgAlt = tour.imageAlt || tour.title;
  const ogImages = shareImage && !shareImage.startsWith('data:') ? [{ url: shareImage, alt: imgAlt }] : undefined;

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'website',
      images: ogImages,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImages?.map((i) => i.url),
    },
  };
}

async function TourJsonLd({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = await fetchTourBySlugFromDb(slug);
  if (!tour) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: tour.seoTitle || tour.title,
    description: tour.seoDescription || tour.summary,
    touristType: 'Du lịch nội địa Việt Nam',
    provider: {
      '@type': 'TravelAgency',
      name: 'VIEHORA TRAVEL',
      telephone: '0931795135',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'VND',
      price: tour.priceNumeric || undefined,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function TourDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <TourJsonLd params={params} />
      </Suspense>
      <Suspense fallback={<div style={{ padding: '60px 0', textAlign: 'center' }}>Đang tải chi tiết tour...</div>}>
        <TourPageClient />
      </Suspense>
    </>
  );
}
