import type { Metadata, Viewport } from 'next';
import { fontVariables } from '@/lib/fonts';
import { siteConfig } from '@/config/site';
import { seoDefaults } from '@/config/seo';
import { AppProviders } from '@/providers';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AgeGate } from '@/components/shared/AgeGate';
import './globals.css';

/**
 * Root-level metadata defines the title template and site-wide fallbacks.
 * Individual routes only ever set `title`/`description`/OG data via
 * `buildMetadata()` in `lib/metadata.ts` — they never redeclare
 * `metadataBase`, `icons`, or the template, which live here exactly once.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    template: `%s — ${siteConfig.name}`,
    default: seoDefaults.defaultTitle,
  },
  description: seoDefaults.defaultDescription,
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: 'device-width',
  initialScale: 1,
};

/**
 * Root layout. Fonts and providers are wired once here — no route below
 * this should re-declare a font or re-wrap itself in a provider that
 * already exists in `AppProviders`.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <AgeGate />
        <AppProviders>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}
