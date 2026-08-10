'use client';

import { ArrowUp } from 'lucide-react';
import { Magnetic } from '@/components/ui/Magnetic';
import { useLenis } from '@/hooks/useLenis';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/** Scrolls to the top of the page — routed through Lenis when available so the motion matches the rest of the site's scroll feel. */
export function BackToTop() {
  const lenis = useLenis();
  const prefersReducedMotion = useReducedMotion();

  const handleClick = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: prefersReducedMotion ? 0 : 1.2 });
      return;
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <Magnetic strength={0.3}>
      <button
        type="button"
        onClick={handleClick}
        aria-label="Back to top"
        className="group flex items-center gap-2 text-caption uppercase tracking-[0.12em] text-text-muted transition-colors duration-fast ease-standard hover:text-gold"
      >
        Back to top
        <ArrowUp
          size={14}
          className="transition-transform duration-fast ease-standard group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </Magnetic>
  );
}
