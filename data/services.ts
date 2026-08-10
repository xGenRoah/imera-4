import type { ServiceSummary } from '@/types';

/**
 * Service content — same CMS-migration seam as `data/projects.ts`. Order
 * here is render order in the bento grid (`components/sections/Services.tsx`),
 * where the first entry is deliberately the featured, larger tile.
 */
export const services: ServiceSummary[] = [
  {
    slug: 'website-development',
    title: 'Premium Website Development',
    description:
      'Marketing sites and brand presences engineered with the same rigor as a product — fast, accessible, and built to be extended, not rebuilt.',
    capabilities: ['Design Systems', 'Next.js', 'CMS Integration', 'Performance'],
    icon: 'Globe',
  },
  {
    slug: 'web-applications',
    title: 'Web Applications',
    description: 'Product interfaces and internal tools, built for the workflows people actually have.',
    capabilities: ['Product Design', 'React', 'API Design', 'Testing'],
    icon: 'LayoutDashboard',
  },
  {
    slug: 'ecommerce',
    title: 'Ecommerce',
    description: 'Storefronts where the catalog and checkout are treated as design surfaces, not afterthoughts.',
    capabilities: ['Headless Commerce', 'Checkout UX', 'Catalog Architecture'],
    icon: 'ShoppingBag',
  },
  {
    slug: 'seo',
    title: 'SEO',
    description: 'Technical and content foundations that hold up as search itself keeps changing.',
    capabilities: ['Technical Audits', 'Structured Data', 'Content Architecture'],
    icon: 'Search',
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Interfaces designed from the interaction outward, not the visual style inward.',
    capabilities: ['Product Design', 'Prototyping', 'Design Systems'],
    icon: 'PenTool',
  },
  {
    slug: 'ai-agents',
    title: 'AI Agents',
    description: 'Embedded agents that reason alongside the people using your product, with a human in the loop by default.',
    capabilities: ['Agent Design', 'Tool Integration', 'Human-in-the-Loop'],
    icon: 'Bot',
  },
  {
    slug: 'automation',
    title: 'Automation',
    description: 'The unglamorous systems work that removes repetitive effort from a team\u2019s day, quietly and reliably.',
    capabilities: ['Workflow Design', 'Integrations', 'Internal Tooling'],
    icon: 'Workflow',
  },
];

export function getServiceBySlug(slug: string): ServiceSummary | undefined {
  return services.find((service) => service.slug === slug);
}
