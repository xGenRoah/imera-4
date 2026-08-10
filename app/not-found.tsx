import { Compass } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { EmptyState } from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/Button';
import { routes } from '@/constants/routes';

/** Global 404. Rendered automatically by Next.js for unmatched routes and manual notFound() calls. */
export default function NotFound() {
  return (
    <Section spacing="lg" className="pt-40">
      <Container>
        <EmptyState
          icon={Compass}
          title="Page not found"
          description="The page you're looking for doesn't exist or has moved."
          action={<Button href={routes.home}>Back to homepage</Button>}
        />
      </Container>
    </Section>
  );
}
