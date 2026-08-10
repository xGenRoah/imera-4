'use client';

import { Suspense, useState, type ReactNode } from 'react';
import { Canvas as FiberCanvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import { getDeviceCapabilities } from '@/three/utils/performance';
import { useMounted } from '@/hooks/useMounted';

interface CanvasProps {
  children: ReactNode;
  /** Rendered instead of the WebGL canvas on unsupported devices, during SSR, or before mount. */
  fallback?: ReactNode;
  className?: string;
  /**
   * When true, stops the render loop entirely (`frameloop="never"`)
   * instead of tearing down the WebGL context. Callers should pass this
   * when the canvas has scrolled out of view — see `hooks/useInView.ts` —
   * so an animating scene doesn't keep costing GPU time for content the
   * visitor can no longer see.
   */
  paused?: boolean;
}

/**
 * The single entry point for every WebGL scene on the site. Individual
 * scenes (under three/scenes/) are passed as `children` — they should
 * never construct their own `<Canvas>`, so DPR capping and the
 * capability/fallback gate stay consistent everywhere WebGL appears.
 *
 * Responsibilities intentionally centralized here:
 *  - SSR/mount safety: WebGL only ever initializes client-side.
 *  - Device gating: unsupported or reduced-motion devices render
 *    `fallback` instead of paying for a WebGL context at all.
 *  - Adaptive DPR: starts at the device's capped max and steps down
 *    further via <PerformanceMonitor> if real-world frame times drop,
 *    rather than committing to a fixed pixel ratio up front.
 *  - Visibility-aware pausing via the `paused` prop.
 *  - Marked `aria-hidden` unconditionally — every scene on this site is
 *    decorative background, never the sole carrier of information, so
 *    assistive tech should skip the canvas rather than announce it.
 */
export function Canvas({ children, fallback = null, className, paused = false }: CanvasProps) {
  const mounted = useMounted();
  const [dpr, setDpr] = useState<number>(1.5);

  if (!mounted) {
    return (
      <div className={className} aria-hidden="true">
        {fallback}
      </div>
    );
  }

  const capabilities = getDeviceCapabilities();

  if (capabilities.tier === 'unsupported' || capabilities.prefersReducedMotion) {
    return (
      <div className={className} aria-hidden="true">
        {fallback}
      </div>
    );
  }

  return (
    <FiberCanvas
      className={className}
      aria-hidden="true"
      dpr={Math.min(dpr, capabilities.maxDpr)}
      frameloop={paused ? 'never' : 'always'}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        alpha: true,
      }}
      camera={{ fov: 45, near: 0.1, far: 100, position: [0, 0, 8] }}
      // Scenes may override this default via their own
      // <PerspectiveCamera makeDefault> — see three/scenes/README.md.
    >
      <PerformanceMonitor onDecline={() => setDpr((current) => Math.max(1, current - 0.5))}>
        <Suspense fallback={null}>{children}</Suspense>
      </PerformanceMonitor>
    </FiberCanvas>
  );
}
