/**
 * Every internal href in the app is derived from this object. Never write a
 * route path as a raw string in a component — import it from here so a
 * future URL change is a one-line edit instead of a grep-and-replace.
 */
export const routes = {
  home: '/',
  work: '/projects',
  project: (slug: string): `/projects/${string}` => `/projects/${slug}`,
  services: '/services',
  service: (slug: string): `/services/${string}` => `/services/${slug}`,
  about: '/about',
  contact: '/contact',
  legal: {
    privacy: '/legal/privacy-policy',
    terms: '/legal/terms',
  },
} as const;
