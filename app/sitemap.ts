import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { routes } from '@/constants/routes';

/**
 * Static route sitemap. Once project/service data is real, extend this
 * with a loop over that data's slugs (mirroring the pattern already used
 * for `robots.ts`'s exclusions) — this file is intentionally the single
 * place new routes need to be registered for search engines.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    routes.home,
    routes.work,
    routes.services,
    routes.about,
    routes.contact,
    routes.legal.privacy,
    routes.legal.terms,
  ];

  return staticRoutes.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: new Date(),
    changeFrequency: path === routes.home ? 'weekly' : 'monthly',
    priority: path === routes.home ? 1 : 0.6,
  }));
}
