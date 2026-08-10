'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import type Lenis from 'lenis';
import { createLenis } from '@/animations/lenis';
import { gsap, ScrollTrigger } from '@/animations/gsap';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const LenisContext = createContext<Lenis | null>(null);

/**
 * Owns the app's single Lenis instance and drives it off `gsap.ticker`
 * rather than its own `requestAnimationFrame` loop. This is the documented
 * pattern for pairing Lenis with GSAP's ScrollTrigger: both libraries end up
 * reading from the same clock, so scroll-linked animations never drift out
 * of sync with the smoothed scroll position.
 *
 * Respects `prefers-reduced-motion`: Lenis is never instantiated for users
 * who've asked for reduced motion, which lets the page fall back to native
 * (instant) scrolling.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const rafCallback = useRef<((time: number) => void) | undefined>(undefined);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const instance = createLenis();
    setLenis(instance);

    instance.on('scroll', ScrollTrigger.update);

    rafCallback.current = (time: number) => {
      instance.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback.current);

    return () => {
      if (rafCallback.current) gsap.ticker.remove(rafCallback.current);
      instance.destroy();
      setLenis(null);
    };
  }, [prefersReducedMotion]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Access the shared Lenis instance — returns null until mounted or if reduced motion is active. */
export function useLenisInstance(): Lenis | null {
  return useContext(LenisContext);
}
