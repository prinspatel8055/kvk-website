import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://kvkmehsana.org';
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || baseUrl;
  const urlPrefix = appUrl;

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'],
    },
    sitemap: `${urlPrefix}/sitemap.xml`,
  };
}
