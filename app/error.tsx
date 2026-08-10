'use client';

import { useEffect } from 'react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { ErrorState } from '@/components/shared/ErrorState';

/**
 * Global error boundary. Next.js requires this to be a Client Component.
 * `reset()` re-renders the segment that threw, letting the user retry
 * without a full page reload.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Route to real error monitoring (Sentry, etc.) once it's wired up.
    console.error(error);
  }, [error]);

  return (
    <Section spacing="lg" className="pt-40">
      <Container>
        <ErrorState onRetry={reset} />
      </Container>
    </Section>
  );
}
