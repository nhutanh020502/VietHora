import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/addtour', '/api/'],
      },
    ],
    sitemap: 'https://travel-viehora.vercel.app/sitemap.xml',
  };
}
