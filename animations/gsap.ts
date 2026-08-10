'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';

/**
 * Single registration point for GSAP plugins. Import `gsap` from this file
 * everywhere in the app (never `import { gsap } from 'gsap'` directly) so
 * plugin registration is guaranteed to have run before use.
 *
 * Guarded for SSR: GSAP plugin registration touches `window`, so it only
 * runs in the browser. On the server this module simply exports the base
 * gsap instance, which is inert without a DOM anyway.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  // Defer ScrollTrigger's own RAF to Lenis — see providers/LenisProvider.tsx,
  // which drives both Lenis and ScrollTrigger off a single gsap.ticker loop.
  gsap.ticker.lagSmoothing(0);
}

export { gsap, ScrollTrigger, ScrollToPlugin };
