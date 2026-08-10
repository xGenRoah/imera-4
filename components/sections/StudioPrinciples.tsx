'use client';

import { useEffect, useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Divider } from '@/components/ui/Divider';
import { Eyebrow, Heading } from '@/components/shared/Typography';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const PRINCIPLES = [
  {
    title: 'Design with intention',
    description: 'Every element on the page exists because it earns its place, not because a template put it there.',
  },
  {
    title: 'Performance without compromise',
    description: 'A beautiful interface that loads slowly isn\u2019t a beautiful interface. Speed is a design decision.',
  },
  {
    title: 'Technology that serves people',
    description: 'AI, automation, and motion are tools in service of the experience \u2014 never the point of it.',
  },
  {
    title: 'Craft over shortcuts',
    description: 'The difference between good and exceptional lives in the details most visitors will never consciously notice.',
  },
  {
    title: 'Systems built to evolve',
    description: 'Work that anticipates its own future \u2014 easy to extend, hard to outgrow.',
  },
] as const;

/**
 * A manifesto-style list, visually distinct from the connected `<Process>`
 * timeline: no line or numbered nodes, just large statements with a
 * hairline rule between them — restrained motion, typography doing the work.
 */
export function StudioPrinciples() {
  const listRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    if (prefersReducedMotion) {
      list.querySelectorAll<HTMLElement>('[data-principle]').forEach((el) => {
        el.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      list.querySelectorAll('[data-principle]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: easing.signature.join(','),
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <Section spacing="lg">
      <Container width="content">
        <Eyebrow>Studio Principles</Eyebrow>
        <Heading as="h2" size="h2" className="mt-4 max-w-xl text-text-primary">
          What guides the work.
        </Heading>

        <div ref={listRef} className="mt-16">
          <Divider />
          {PRINCIPLES.map((principle, index) => (
            <div key={principle.title} data-principle className="opacity-0">
              <div className="grid grid-cols-1 gap-3 py-10 sm:grid-cols-[80px_1fr] sm:gap-8">
                <span className="font-mono text-caption text-text-muted">{String(index + 1).padStart(2, '0')}</span>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-2 lg:gap-12">
                  <h3 className="font-display text-h4 text-text-primary">{principle.title}</h3>
                  <p className="max-w-md text-body-sm text-text-secondary">{principle.description}</p>
                </div>
              </div>
              <Divider />
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
