'use client';

import { useRef } from 'react';
import { useAgeVerification } from '@/hooks/useAgeVerification';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/animations/gsap';
import { duration, easing } from '@/constants/design-tokens';
import { siteConfig } from '@/config/site';

/**
 * Full-screen entrance gate. Mounted once, above `<AppProviders>`, in
 * `app/layout.tsx`. Renders nothing once a prior visit has already been
 * confirmed (or before that's known, during the initial `'checking'` tick),
 * so returning visitors never see it.
 */
export function AgeGate() {
  const { status, verify } = useAgeVerification();
  const prefersReducedMotion = useReducedMotion();
  const overlayRef = useRef<HTMLDivElement>(null);

  if (status !== 'unverified') return null;

  const handleEnter = () => {
    if (prefersReducedMotion || !overlayRef.current) {
      verify();
      return;
    }

    gsap.to(overlayRef.current, {
      opacity: 0,
      filter: 'blur(24px)',
      duration: duration.slow,
      ease: easing.signature.join(','),
      onComplete: verify,
    });
  };

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-heading"
      className="fixed inset-0 z-system flex flex-col items-center justify-center bg-background px-6 text-center"
    >
      <p id="age-gate-heading" className="font-display text-h2 tracking-tight text-text-primary">
        {siteConfig.name}
      </p>

      <p className="mt-6 max-w-sm text-body-sm text-text-secondary">
        By entering, you confirm you are at least 18 years old.
      </p>

      <button
        type="button"
        onClick={handleEnter}
        className="group relative mt-10 text-body-sm font-medium uppercase tracking-[0.16em] text-text-primary transition-colors duration-fast ease-standard hover:text-gold"
      >
        Enter
        <span className="mt-2 block h-px w-full scale-x-100 bg-current transition-transform duration-base ease-standard group-hover:scale-x-0" />
      </button>
    </div>
  );
}
