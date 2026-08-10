'use client';

import { useEffect, useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Eyebrow, Heading } from '@/components/shared/Typography';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const STAGES = [
  {
    title: 'Discovery',
    description: 'Understanding the product, the audience, and the constraints before a single pixel moves.',
  },
  {
    title: 'Strategy',
    description: 'Turning that understanding into a concrete plan — scope, architecture, and what success looks like.',
  },
  {
    title: 'Design',
    description: 'Interface and interaction design, developed alongside engineering rather than handed off to it.',
  },
  {
    title: 'Development',
    description: 'Production-grade engineering from the first commit — no disposable prototype to rebuild later.',
  },
  {
    title: 'Launch',
    description: 'A deliberate release, checked against performance, accessibility, and SEO before it goes live.',
  },
  {
    title: 'Optimization',
    description: 'Real usage informs real refinement — the engagement doesn\u2019t end at the launch date.',
  },
] as const;

/**
 * A vertical timeline where a thin gold progress line draws itself in as
 * the visitor scrolls (scrubbed, not autoplaying), and each stage fades
 * into place independently. The progress line is the section's one
 * scroll-driven storytelling device — everything else is a simple,
 * once-only reveal.
 */
export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const progress = progressRef.current;
    if (!container || !progress) return;

    if (prefersReducedMotion) {
      progress.style.transform = 'scaleY(1)';
      container.querySelectorAll<HTMLElement>('[data-process-item]').forEach((item) => {
        item.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: container, start: 'top 65%', end: 'bottom 75%', scrub: true },
        },
      );

      container.querySelectorAll('[data-process-item]').forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: easing.signature.join(','),
            scrollTrigger: { trigger: item, start: 'top 85%', once: true },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <Section spacing="lg" className="border-t border-border/10">
      <Container width="wide">
        <Eyebrow>Process</Eyebrow>
        <Heading as="h2" size="h2" className="mt-4 max-w-xl text-text-primary">
          How an engagement actually runs.
        </Heading>

        <div ref={containerRef} className="relative mt-20 max-w-3xl">
          <div className="absolute bottom-2 left-4 top-2 w-px bg-border/15" aria-hidden="true" />
          <div
            ref={progressRef}
            className="absolute bottom-2 left-4 top-2 w-px origin-top scale-y-0 bg-gold"
            aria-hidden="true"
          />

          <ol className="flex flex-col gap-16">
            {STAGES.map((stage, index) => (
              <li key={stage.title} data-process-item className="relative pl-12 opacity-0">
                <span className="absolute left-0 top-1 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong/20 bg-background font-mono text-caption text-text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-h4 text-text-primary">{stage.title}</h3>
                <p className="mt-2 max-w-lg text-body-sm text-text-secondary">{stage.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
