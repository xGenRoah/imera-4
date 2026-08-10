'use client';

import Lenis from 'lenis';

/**
 * Factory for the app's single Lenis instance. Centralized so scroll feel
 * (duration, easing) is tuned in exactly one place — see
 * providers/LenisProvider.tsx for lifecycle management.
 */
export function createLenis(): Lenis {
  return new Lenis({
    duration: 1.1,
    easing: (t: number) => 1 - Math.pow(1 - t, 3), // cubic ease-out — matches --ease-out
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.2,
    autoRaf: false, // driven by gsap.ticker instead — see LenisProvider
  });
}
