'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Globe,
  LayoutDashboard,
  ShoppingBag,
  Search,
  PenTool,
  Bot,
  Workflow,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Eyebrow, Heading } from '@/components/shared/Typography';
import { IconWrapper } from '@/components/ui/IconWrapper';
import { routes } from '@/constants/routes';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';
import type { ServiceSummary } from '@/types';

/** Resolves the string icon key from `data/services.ts` to an actual component — see that file's header comment. */
const ICON_MAP: Record<string, LucideIcon> = {
  Globe,
  LayoutDashboard,
  ShoppingBag,
  Search,
  PenTool,
  Bot,
  Workflow,
};

interface ServiceCardProps {
  service: ServiceSummary;
  featured?: boolean;
}

function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const Icon = ICON_MAP[service.icon] ?? Globe;

  return (
    <Link
      href={routes.service(service.slug)}
      className={cn(
        'group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-border/10 bg-surface-elevated p-8 transition-colors duration-base ease-standard hover:border-border-strong/20',
        featured ? 'lg:p-10' : '',
      )}
    >
      {/* Corner brackets — the "animated border" moment, restrained to four
          small strokes rather than a full glowing outline. */}
      {(['top-4 left-4 border-l border-t', 'top-4 right-4 border-r border-t', 'bottom-4 left-4 border-l border-b', 'bottom-4 right-4 border-r border-b'] as const).map(
        (position) => (
          <span
            key={position}
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute h-3 w-3 border-gold/0 transition-all duration-base ease-standard group-hover:h-4 group-hover:w-4 group-hover:border-gold/60',
              position,
            )}
          />
        ),
      )}

      <div>
        <IconWrapper
          icon={Icon}
          size={featured ? 'lg' : 'md'}
          tone="gold"
          className="transition-transform duration-base ease-standard group-hover:scale-110 group-hover:rotate-3"
        />

        <h3
          className={cn(
            'mt-6 font-display text-text-primary transition-colors duration-fast ease-standard group-hover:text-gold',
            featured ? 'text-h3' : 'text-h5',
          )}
        >
          {service.title}
        </h3>

        <p className={cn('mt-3 text-text-secondary', featured ? 'max-w-md text-body-lg' : 'text-body-sm')}>
          {service.description}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
        {service.capabilities.slice(0, featured ? 4 : 2).map((capability) => (
          <span key={capability} className="text-caption text-text-muted">
            {capability}
          </span>
        ))}
        <ArrowUpRight
          size={16}
          className="ml-auto shrink-0 text-text-muted transition-all duration-base ease-standard group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold"
        />
      </div>
    </Link>
  );
}

interface ServicesProps {
  services: ServiceSummary[];
  /** 'h1' when this section is the primary content of a dedicated page (e.g. /services); 'h2' as a homepage section. */
  headingLevel?: 'h1' | 'h2';
  className?: string;
}

/**
 * Interactive bento grid. The first service renders as a 2×2 featured
 * tile (`lg:col-span-2 lg:row-span-2`); the rest fill in as uniform 1×1
 * tiles via `grid-auto-flow`. Deliberately not built on the shared `<Grid>`
 * primitive — that component applies one column-count to every child
 * uniformly, which can't express a bento's asymmetric spans.
 */
export function Services({ services, headingLevel = 'h2', className }: ServicesProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const cards = section.querySelectorAll('[data-service-card]');

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: easing.signature.join(','),
          stagger: 0.08,
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        },
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <Section spacing="lg" className={className}>
      <Container width="wide">
        <Eyebrow>Services</Eyebrow>
        <Heading as={headingLevel} size="h2" className="mt-4 max-w-xl text-text-primary">
          Every discipline a flagship product needs, under one roof.
        </Heading>

        <div
          ref={sectionRef}
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(240px,auto)]"
        >
          {services.map((service, index) => (
            <div
              key={service.slug}
              data-service-card
              className={index === 0 ? 'lg:col-span-2 lg:row-span-2' : undefined}
            >
              <ServiceCard service={service} featured={index === 0} />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
