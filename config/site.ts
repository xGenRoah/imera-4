export const siteConfig = {
  name: 'IMERA',
  legalName: 'Imera Studio',
  tagline: 'AI-powered web design & engineering for brands that can\u2019t look ordinary.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://imera.studio',
  locale: 'en_US',
  themeColor: '#0c0b0a',

  contact: {
    email: 'studio@imera.studio',
  },

  social: {
    instagram: 'https://instagram.com/imera.studio',
    linkedin: 'https://linkedin.com/company/imera-studio',
    x: 'https://x.com/imerastudio',
  },
} as const;

export type SiteConfig = typeof siteConfig;
