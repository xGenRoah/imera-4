'use client';

import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  rootMargin?: string;
  /** Once true, stop observing — for content that only needs to know "has this been seen yet". */
  once?: boolean;
}

/**
 * Tracks whether an element is currently intersecting the viewport.
 * Deliberately ref-based (not a scroll listener) so it costs nothing
 * outside of the browser's own compositor thread — this is what lets the
 * Hero scene pause its render loop while scrolled away without adding a
 * scroll listener of its own.
 */
export function useInView<T extends HTMLElement>({ rootMargin = '0px', once = false }: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      { rootMargin },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin, once]);

  return { ref, isInView };
}
