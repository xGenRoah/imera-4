import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, type LucideIcon, Globe, LayoutDashboard, ShoppingBag, Search, PenTool, Bot, Workflow } from 'lucide-react';
import { buildMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { IconWrapper } from '@/components/ui/IconWrapper';
import { Eyebrow, Heading, Text } from '@/components/shared/Typography';
import { services, getServiceBySlug } from '@/data/services';
import { routes } from '@/constants/routes';

/** Mirrors the icon map in components/sections/Services.tsx — see that file's header comment on why icons are string keys in the data layer. */
const ICON_MAP: Record<string, LucideIcon> = { Globe, LayoutDashboard, ShoppingBag, Search, PenTool, Bot, Workflow };

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildMetadata({
      title: 'Service',
      description: 'Service detail.',
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const Icon = ICON_MAP[service.icon] ?? Globe;
  const otherServices = services.filter((entry) => entry.slug !== service.slug);

  return (
    <>
      <Section spacing="lg" className="pt-40">
        <Container width="content">
          <IconWrapper icon={Icon} size="lg" tone="gold" />
          <Eyebrow className="mt-8 block">Services</Eyebrow>
          <Heading as="h1" size="h1" className="mt-4 max-w-2xl text-text-primary">
            {service.title}
          </Heading>
          <Text size="lg" tone="primary" className="mt-6 max-w-2xl">
            {service.description}
          </Text>

          <div className="mt-10 flex flex-wrap gap-2">
            {service.capabilities.map((capability) => (
              <Tag key={capability}>{capability}</Tag>
            ))}
          </div>

          <div className="mt-12">
            <Button href={routes.contact} size="lg">
              Start a conversation
            </Button>
          </div>
        </Container>
      </Section>

      <Section spacing="md" className="border-t border-border/10">
        <Container width="wide">
          <Eyebrow>Other Services</Eyebrow>
          <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((entry) => (
              <Link
                key={entry.slug}
                href={routes.service(entry.slug)}
                className="group flex items-center justify-between gap-4 border-b border-border/10 py-4 transition-colors duration-fast ease-standard hover:border-border-strong/20"
              >
                <span className="font-display text-h6 text-text-primary transition-colors duration-fast ease-standard group-hover:text-gold">
                  {entry.title}
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-text-muted transition-all duration-fast ease-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
                />
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
