import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { Contact } from '@/components/sections/Contact';
import { FAQ } from '@/components/sections/FAQ';

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description: 'Start a project with IMERA.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <Contact headingLevel="h1" className="pt-40" />
      <FAQ />
    </>
  );
}
