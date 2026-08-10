import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { About } from '@/components/sections/About';
import { StudioPrinciples } from '@/components/sections/StudioPrinciples';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description: 'The studio, its craft, and the principles behind IMERA.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <About headingLevel="h1" className="pt-40" />
      <StudioPrinciples />
    </>
  );
}
