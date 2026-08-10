'use client';

import { useEffect, useState } from 'react';

/**
 * Defers mounting non-critical content (the Hero's WebGL scene) until the
 * browser is idle, so the initial paint — headline, copy, CTAs — never
 * waits on Three.js's parse/compile cost. Falls back to a short timeout on
 * browsers without `requestIdleCallback` (Safari).
 *
 * `timeout` bounds worst-case delay: on a busy main thread the scene still
 * mounts within `timeout`ms rather than waiting indefinitely for an idle
 * window.
 */
export function useIdleMount(timeout = 1200): boolean {
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => setShouldMount(true), { timeout });
      return () => window.cancelIdleCallback(id);
    }

    const id = window.setTimeout(() => setShouldMount(true), 200);
    return () => window.clearTimeout(id);
  }, [timeout]);

  return shouldMount;
}
