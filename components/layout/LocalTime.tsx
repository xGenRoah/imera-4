'use client';

import { useEffect, useState } from 'react';

/**
 * A small live-updating clock showing the visitor's own local time —
 * deliberately not a fabricated studio-location time, since nowhere else
 * on the site claims a physical HQ. Updates once a minute; a clock doesn't
 * need per-second precision to read as "alive".
 */
export function LocalTime() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }));
    };

    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  // Renders nothing until mounted — the visitor's locale/timezone can't be
  // known during SSR, so guessing here would risk a hydration mismatch.
  if (!time) return null;

  return (
    <span className="tabular-nums">
      Local time — <time>{time}</time>
    </span>
  );
}
