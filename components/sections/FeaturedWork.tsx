import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Eyebrow, Heading, Text } from '@/components/shared/Typography';
import { Button } from '@/components/ui/Button';
import { ProjectCard } from './ProjectCard';
import { routes } from '@/constants/routes';
import type { ProjectSummary } from '@/types';

interface FeaturedWorkProps {
  projects: ProjectSummary[];
}

/**
 * Homepage work teaser. Takes `projects` as a prop rather than importing
 * `data/projects.ts` directly, so the same section could be handed a
 * filtered or CMS-sourced subset without a rewrite. The full archive lives
 * at `/projects` (`app/(routes)/projects/page.tsx`), which renders the
 * same `ProjectCard` against the complete list.
 */
export function FeaturedWork({ projects }: FeaturedWorkProps) {
  return (
    <Section spacing="lg">
      <Container width="wide">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Selected Work</Eyebrow>
            <Heading as="h2" size="h2" className="mt-4 max-w-xl text-text-primary">
              Work built to hold up under scrutiny.
            </Heading>
          </div>
          <Text size="base" className="max-w-sm">
            A selection of recent engagements across commerce, applications, and AI-native products.
          </Text>
        </div>

        <div className="mt-16 flex flex-col gap-20 lg:gap-28">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <div className="mt-20 flex justify-center">
          <Button href={routes.work} variant="secondary" size="lg">
            View all work
          </Button>
        </div>
      </Container>
    </Section>
  );
}
