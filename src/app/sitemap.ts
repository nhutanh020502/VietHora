import type { MetadataRoute } from 'next';
import { fetchAllArticlesFromDb, fetchAllToursFromDb } from '@/lib/supabaseServer';

const SITE_URL = 'https://travel-viehora.vercel.app';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/gioi-thieu`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/category/trong-nuoc`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/category/gia-re`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/tin-tuc`, lastModified: now, changeFrequency: 'daily', priority: 0.85 },
    { url: `${SITE_URL}/ve-may-bay`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE_URL}/tim-kiem`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
  ];

  const [tours, articles] = await Promise.all([
    fetchAllToursFromDb().catch(() => []),
    fetchAllArticlesFromDb().catch(() => []),
  ]);

  const tourRoutes: MetadataRoute.Sitemap = tours.map((t) => ({
    url: `${SITE_URL}/tour/${t.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/tin-tuc/${a.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...tourRoutes, ...articleRoutes];
}
