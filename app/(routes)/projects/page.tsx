import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Eyebrow, Heading, Text } from '@/components/shared/Typography';
import { ProjectCard } from '@/components/sections/ProjectCard';
import { projects } from '@/data/projects';

export const metadata: Metadata = buildMetadata({
  title: 'Work',
  description: 'Selected projects across ecommerce, web applications, AI agents, and brand identity.',
  path: '/projects',
});

/**
 * Full work archive. Renders every entry in `data/projects.ts` through the
 * same `ProjectCard` used on the homepage teaser — the card itself has no
 * idea whether it's in a 3-item teaser or a full archive.
 */
export default function ProjectsPage() {
  return (
    <Section spacing="lg" className="pt-40">
      <Container width="wide">
        <Eyebrow>Work</Eyebrow>
        <Heading as="h1" size="h1" className="mt-4 max-w-2xl">
          Selected engagements, end to end.
        </Heading>
        <Text size="lg" className="mt-6 max-w-prose">
          Every project below spans strategy, design, and engineering delivered as one continuous
          effort, not a sequence of handoffs.
        </Text>

        <div className="mt-20 flex flex-col gap-20 lg:gap-28">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
