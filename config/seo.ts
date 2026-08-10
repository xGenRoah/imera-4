import { siteConfig } from './site';

export const seoDefaults = {
  titleTemplate: `%s — ${siteConfig.name}`,
  defaultTitle: `${siteConfig.name} — Premium AI-Powered Web Design & Engineering`,
  defaultDescription:
    'IMERA designs and engineers flagship digital experiences \u2014 websites, web applications, and AI-driven products \u2014 for luxury, healthcare, and high-growth brands.',
  defaultImage: '/images/og-default.jpg',
  twitterHandle: '@imerastudio',
} as const;
