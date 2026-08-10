import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';
import { seoDefaults } from '@/config/seo';
import type { SeoProps } from '@/types';

/**
 * Builds a Next.js `Metadata` object from the page's SEO intent. Every
 * route's `generateMetadata` should return `buildMetadata({...})` rather
 * than constructing the `Metadata` shape by hand — this is the one place
 * that knows how title templating, canonical URLs, and OG/Twitter defaults
 * compose together.
 */
export function buildMetadata({ title, description, path, image, noIndex = false }: SeoProps): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const ogImage = image ?? seoDefaults.defaultImage;

  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: ogImage }],
      locale: siteConfig.locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: seoDefaults.twitterHandle,
    },
  };
}
