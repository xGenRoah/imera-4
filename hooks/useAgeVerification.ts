'use client';

import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'imera-age-verified';

type VerificationStatus = 'checking' | 'unverified' | 'verified';

/**
 * Reads/writes age-gate confirmation to localStorage. Starts in a
 * `'checking'` state so the server-rendered and first client render both
 * produce nothing (avoiding a hydration mismatch) — the real status is
 * only known after mount, when localStorage becomes available.
 *
 * This intentionally lives outside `providers/` per the Commit #1
 * architecture note: nothing else in the component tree needs to react to
 * this value, so it doesn't warrant a Context — `<AgeGate>` is the sole
 * consumer, mounted once in `app/layout.tsx`.
 */
export function useAgeVerification() {
  const [status, setStatus] = useState<VerificationStatus>('checking');

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    setStatus(stored === 'true' ? 'verified' : 'unverified');
  }, []);

  const verify = useCallback(() => {
    window.localStorage.setItem(STORAGE_KEY, 'true');
    setStatus('verified');
  }, []);

  return { status, verify };
}
