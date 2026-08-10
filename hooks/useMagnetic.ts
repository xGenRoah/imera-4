'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from './useReducedMotion';
import { useMediaQuery } from './useMediaQuery';

/**
 * Drives the "magnetic" pointer-follow effect used on nav links and
 * primary CTAs: the element eases toward the cursor within `strength` of
 * its own movement, and springs back on pointer leave.
 *
 * Disabled for touch devices (no hover to react to) and
 * `prefers-reduced-motion` — returns an inert ref in both cases so the
 * calling component doesn't need its own branch.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35) {
  const ref = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useMediaQuery('(pointer: coarse)');

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion || isCoarsePointer) return;

    const xTo = gsap.quickTo(element, 'x', { duration: 0.5, ease: easing.out.join(',') });
    const yTo = gsap.quickTo(element, 'y', { duration: 0.5, ease: easing.out.join(',') });

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = element.getBoundingClientRect();
      const relativeX = event.clientX - (bounds.left + bounds.width / 2);
      const relativeY = event.clientY - (bounds.top + bounds.height / 2);
      xTo(relativeX * strength);
      yTo(relativeY * strength);
    };

    const handlePointerLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener('pointermove', handlePointerMove);
    element.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      element.removeEventListener('pointermove', handlePointerMove);
      element.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [strength, prefersReducedMotion, isCoarsePointer]);

  return ref;
}
