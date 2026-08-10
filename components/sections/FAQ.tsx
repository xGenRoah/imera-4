'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Divider } from '@/components/ui/Divider';
import { Eyebrow, Heading } from '@/components/shared/Typography';
import { cn } from '@/lib/utils';

const FAQS = [
  {
    question: 'What does a typical engagement look like?',
    answer:
      'Most projects move through discovery, design, and development as one continuous effort rather than separate phases with formal handoffs. We scope the shape of that up front, together, before any design work starts.',
  },
  {
    question: 'Do you work with early-stage startups?',
    answer:
      'Yes \u2014 alongside more established teams. What matters more than company stage is having a clear enough problem to design against; we\u2019ll help sharpen that in discovery if it isn\u2019t there yet.',
  },
  {
    question: 'Can you work within our existing design system or brand?',
    answer:
      'Yes. We\u2019re equally comfortable extending an established system as building one from scratch \u2014 the approach in discovery is the same either way: understand the constraints before designing inside them.',
  },
  {
    question: 'Do you offer support after launch?',
    answer:
      'Ongoing partnerships are common \u2014 iterative work after launch, informed by how the product is actually being used, rather than a one-time handoff.',
  },
  {
    question: 'How do AI agents fit into a typical project?',
    answer:
      'Only where they solve a real problem. When they\u2019re relevant, we design them human-in-the-loop by default \u2014 assisting a decision, not making it unsupervised.',
  },
  {
    question: 'What industries do you work with?',
    answer:
      'Primarily luxury, healthcare, and high-growth product companies \u2014 domains where the interface itself carries real trust, not just aesthetics.',
  },
] as const;

interface FAQItemProps {
  question: string;
  answer: string;
}

function FAQItem({ question, answer }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-border/10 py-2">
      <h3>
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-controls={`${id}-panel`}
          className="flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className="font-display text-h5 text-text-primary">{question}</span>
          <Plus
            size={20}
            className={cn('shrink-0 text-text-muted transition-transform duration-base ease-standard', isOpen && 'rotate-45 text-gold')}
            aria-hidden="true"
          />
        </button>
      </h3>

      {/* Grid-rows height animation: 0fr → 1fr, no JS height measurement
          required and nothing to keep in sync with content length. */}
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={id}
        className={cn(
          'grid overflow-hidden transition-[grid-template-rows] duration-base ease-standard',
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="min-h-0">
          <p className="max-w-2xl pb-6 text-body-sm text-text-secondary">{answer}</p>
        </div>
      </div>
    </div>
  );
}

/** Accessible accordion — native disclosure semantics (button + aria-expanded + aria-controls), independently togglable panels. */
export function FAQ() {
  return (
    <Section spacing="lg" className="border-t border-border/10">
      <Container width="content">
        <Eyebrow>FAQ</Eyebrow>
        <Heading as="h2" size="h2" className="mt-4 max-w-xl text-text-primary">
          Questions worth answering upfront.
        </Heading>

        <div className="mt-16">
          <Divider />
          {FAQS.map((faq) => (
            <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
