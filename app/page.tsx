import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { Hero } from '@/components/sections/Hero';
import { FeaturedWork } from '@/components/sections/FeaturedWork';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { About } from '@/components/sections/About';
import { StudioPrinciples } from '@/components/sections/StudioPrinciples';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { projects } from '@/data/projects';
import { services } from '@/data/services';

export const metadata: Metadata = buildMetadata({
  title: 'AI-Powered Web Design & Engineering',
  description:
    'IMERA designs and engineers flagship digital experiences for luxury, healthcare, and high-growth brands.',
  path: '/',
});

/**
 * Homepage composition — every top-level section, in order. Each is a
 * self-contained component from `components/sections/`; this file's only
 * job is ordering and handing each one its data.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork projects={projects.slice(0, 3)} />
      <Services services={services} />
      <Process />
      <About />
      <StudioPrinciples />
      <FAQ />
      <Contact />
    </>
  );
}
