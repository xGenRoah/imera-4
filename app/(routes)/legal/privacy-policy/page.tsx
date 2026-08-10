import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Heading, Text } from '@/components/shared/Typography';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy',
  description: 'How IMERA collects, uses, and protects your data.',
  path: '/legal/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <Section spacing="lg" className="pt-40">
      <Container width="prose">
        <Heading as="h1" size="h1">
          Privacy Policy
        </Heading>
        <Text size="lg" className="mt-6">
          Foundation route — legal copy is added next.
        </Text>
      </Container>
    </Section>
  );
}
