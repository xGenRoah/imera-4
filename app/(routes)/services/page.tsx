import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { services } from '@/data/services';

export const metadata: Metadata = buildMetadata({
  title: 'Services',
  description: 'Websites, web applications, ecommerce, SEO, UI/UX, AI agents, and automation.',
  path: '/services',
});

/**
 * The Services grid IS this page's primary content — it renders its own
 * h1 (`headingLevel="h1"`) rather than sitting under a separate page hero
 * that would just repeat "Services" a second time.
 */
export default function ServicesPage() {
  return (
    <>
      <Services services={services} headingLevel="h1" className="pt-40" />
      <Process />
    </>
  );
}
