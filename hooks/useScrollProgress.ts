'use client';

import { useEffect, useState } from 'react';
import { useLenis } from './useLenis';

/**
 * Returns 0–1 scroll progress through the full document height. Built on
 * top of the shared Lenis instance so it reflects smoothed scroll position,
 * not raw `window.scrollY` — keeps any progress-driven UI (a scroll
 * indicator, a progress bar) visually in sync with the smooth-scroll feel.
 */
export function useScrollProgress(): number {
  const lenis = useLenis();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!lenis) return;

    const handleScroll = ({ progress: p }: { progress: number }) => setProgress(p);
    lenis.on('scroll', handleScroll);

    return () => {
      lenis.off('scroll', handleScroll);
    };
  }, [lenis]);

  return progress;
}
