import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Divider } from '@/components/ui/Divider';
import { Tag } from '@/components/ui/Tag';
import { Eyebrow, Heading, Text } from '@/components/shared/Typography';
import { ProjectVisual } from '@/components/sections/ProjectVisual';
import { CaseStudyGallery } from '@/components/sections/CaseStudyGallery';
import { NextProject } from '@/components/sections/NextProject';
import { projects, getProjectBySlug, getAdjacentProject } from '@/data/projects';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/** Pre-renders every known case study at build time — this is static content, not request-scoped. */
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return buildMetadata({
      title: 'Project',
      description: 'Case study.',
      path: `/projects/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: project.title,
    description: project.excerpt,
    path: `/projects/${slug}`,
  });
}

/** Label/copy pair used for the Challenge / Approach / Solution narrative blocks. */
function NarrativeBlock({ label, copy }: { label: string; copy: string }) {
  return (
    <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-[200px_1fr] md:gap-12">
      <span className="text-caption font-medium uppercase tracking-[0.16em] text-gold">{label}</span>
      <Text size="lg" tone="primary" className="max-w-2xl">
        {copy}
      </Text>
    </div>
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getAdjacentProject(project.slug);

  return (
    <>
      <Section spacing="none" className="pb-16 pt-40">
        <Container width="wide">
          <Eyebrow>{project.category}</Eyebrow>
          <Heading as="h1" size="display" className="mt-6 max-w-4xl">
            {project.title}
          </Heading>

          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 text-body-sm text-text-secondary">
            <span>
              <span className="text-text-muted">Client — </span>
              {project.client}
            </span>
            <span>
              <span className="text-text-muted">Year — </span>
              {project.year}
            </span>
            <div className="flex flex-wrap gap-2">
              {project.services.map((service) => (
                <Tag key={service}>{service}</Tag>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Container width="wide">
        <ProjectVisual category={project.category} className="aspect-[16/9] w-full" />
      </Container>

      <Section spacing="lg">
        <Container width="content">
          <Text size="lg" tone="primary" className="max-w-2xl">
            {project.description}
          </Text>

          <Divider className="mt-16" />
          {project.challenge && <NarrativeBlock label="Challenge" copy={project.challenge} />}
          {project.approach && (
            <>
              <Divider />
              <NarrativeBlock label="Approach" copy={project.approach} />
            </>
          )}
          {project.solution && (
            <>
              <Divider />
              <NarrativeBlock label="Solution" copy={project.solution} />
            </>
          )}
          <Divider />
        </Container>
      </Section>

      <Section spacing="none" className="pb-24">
        <Container width="wide">
          <CaseStudyGallery category={project.category} gallery={project.gallery} />
        </Container>
      </Section>

      {project.results && project.results.length > 0 && (
        <Section spacing="md" className="border-t border-border/10">
          <Container width="wide">
            <Eyebrow>At a Glance</Eyebrow>
            <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-3">
              {project.results.map((result) => (
                <div key={result.label}>
                  <span className="text-caption uppercase tracking-[0.14em] text-text-muted">
                    {result.label}
                  </span>
                  <p className="mt-3 font-display text-h5 text-text-primary">{result.value}</p>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Container width="wide">
        <NextProject project={nextProject} />
      </Container>
    </>
  );
}
