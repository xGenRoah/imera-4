'use client';

import { useMediaQuery } from './useMediaQuery';

/**
 * The JS-side counterpart to the `prefers-reduced-motion` CSS handling in
 * styles/utilities.css. GSAP timelines and R3F animation loops can't be
 * disabled via CSS, so every animation entry point (see animations/) should
 * branch on this hook and skip straight to the end state when it's true.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
