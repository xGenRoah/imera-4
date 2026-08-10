import { routes } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { services } from './services';
import type { NavLink, FooterColumn } from '@/types';

/** Primary header navigation. Kept flat by design — this brand doesn't use mega-menus. */
export const primaryNav: NavLink[] = [
  { label: 'Work', href: routes.work },
  { label: 'Services', href: routes.services },
  { label: 'About', href: routes.about },
  { label: 'Contact', href: routes.contact },
];

export const footerColumns: FooterColumn[] = [
  {
    heading: 'Studio',
    links: [
      { label: 'Work', href: routes.work },
      { label: 'About', href: routes.about },
      { label: 'Contact', href: routes.contact },
    ],
  },
  {
    heading: 'Services',
    links: services.slice(0, 4).map((service) => ({ label: service.title, href: routes.service(service.slug) })),
  },
  {
    heading: 'Connect',
    links: [
      { label: 'Instagram', href: siteConfig.social.instagram, external: true },
      { label: 'LinkedIn', href: siteConfig.social.linkedin, external: true },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: routes.legal.privacy },
      { label: 'Terms of Service', href: routes.legal.terms },
    ],
  },
];
