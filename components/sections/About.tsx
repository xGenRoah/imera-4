'use client';

import { useEffect, useRef } from 'react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Eyebrow, Heading } from '@/components/shared/Typography';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

const PARAGRAPHS = [
  'IMERA exists at the intersection of design and engineering \u2014 two disciplines we don\u2019t believe should be handed off between teams, one finishing where the other begins. The same people who shape an interface are accountable for how it performs in a real browser, on a real connection.',
  'That means a project moves through discovery, design, and development as one continuous effort rather than a sequence of approvals. Fewer handoffs, fewer places for intent to get lost in translation between a mockup and the thing that actually ships.',
  'We work in AI-native tools because they let a small studio move with the precision of a much larger one \u2014 not as a novelty, and not in place of judgment. The craft is still the point.',
] as const;

/**
 * Large editorial typography, minimal layout, no invented history or
 * statistics — studio philosophy stated plainly rather than marketed.
 */
export function About({
  headingLevel = 'h2',
  className,
}: {
  /**
   * 'h1' when this is a dedicated page's primary content (renders a real,
   * visible page title). 'h2' as a homepage section, where the heading
   * stays visually hidden — a visible one would just repeat the Eyebrow's
   * "About" a second time immediately below it.
   */
  headingLevel?: 'h1' | 'h2';
  className?: string;
} = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion) {
      container.querySelectorAll<HTMLElement>('[data-about-para]').forEach((el) => {
        el.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      container.querySelectorAll('[data-about-para]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: easing.signature.join(','),
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <Section spacing="lg" className={cn('border-t border-border/10', className)}>
      <Container width="wide">
        <div ref={containerRef} className="grid grid-cols-1 gap-12 lg:grid-cols-[280px_1fr] lg:gap-20">
          <div>
            <Eyebrow>About</Eyebrow>
            {headingLevel === 'h1' ? (
              <Heading as="h1" size="h2" className="mt-4 max-w-xs text-text-primary">
                The studio behind IMERA.
              </Heading>
            ) : (
              <Heading as="h2" className="visually-hidden">
                About IMERA
              </Heading>
            )}
          </div>

          <div className="flex flex-col gap-10">
            {PARAGRAPHS.map((paragraph) => (
              <p
                key={paragraph}
                data-about-para
                className="max-w-3xl font-display text-h4 leading-snug text-text-primary opacity-0"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
