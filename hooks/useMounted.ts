'use client';

import { useEffect, useState } from 'react';

/**
 * Tracks client-side mount state. Use to gate anything that reads
 * browser-only APIs (window, matchMedia, WebGL capability) and would
 * otherwise cause a hydration mismatch if rendered during SSR.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
