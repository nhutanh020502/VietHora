import type { Metadata } from 'next';
import { Suspense } from 'react';
import { fetchArticleBySlugFromDb } from '@/lib/supabaseServer';
import ArticlePageClient from './ArticlePageClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await fetchArticleBySlugFromDb(slug);

  if (!article) {
    return {
      title: 'Cẩm nang du lịch | VIEHORA TRAVEL',
      description: 'Cẩm nang kinh nghiệm khám phá Việt Nam từ VIEHORA TRAVEL.',
    };
  }

  const title = article.seoTitle || `${article.title} | VIEHORA TRAVEL`;
  const description = article.seoDescription || article.excerpt;
  const keywords = article.seoKeywords && article.seoKeywords.length > 0
    ? article.seoKeywords
    : ['cẩm nang du lịch', 'du lịch Việt Nam', 'VIEHORA TRAVEL', article.title];

  const shareImage = article.seoImage || article.image;
  const imgAlt = article.imageAlt || article.title;
  const ogImages = shareImage && !shareImage.startsWith('data:') ? [{ url: shareImage, alt: imgAlt }] : undefined;

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      type: 'article',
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

async function ArticleJsonLd({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await fetchArticleBySlugFromDb(slug);
  if (!article) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    author: {
      '@type': 'Organization',
      name: article.author || 'VIEHORA TRAVEL',
    },
    publisher: {
      '@type': 'Organization',
      name: 'VIEHORA TRAVEL',
    },
    keywords: article.seoKeywords?.join(', '),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <>
      <Suspense fallback={null}>
        <ArticleJsonLd params={params} />
      </Suspense>
      <Suspense
        fallback={
          <main className="container" style={{ maxWidth: '860px', padding: '64px 0', textAlign: 'center', color: 'var(--muted)' }}>
            Đang tải bài viết...
          </main>
        }
      >
        <ArticlePageClient />
      </Suspense>
    </>
  );
}
