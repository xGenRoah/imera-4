/**
 * Device capability detection for the WebGL layer. Every future scene
 * should gate its own quality settings (particle counts, postprocessing
 * passes, shadow resolution) off this, and the <Canvas> wrapper uses it to
 * decide whether to render WebGL at all vs. falling back to a static
 * poster image for low-end devices and reduced-motion users.
 */

export type GraphicsTier = 'high' | 'medium' | 'low' | 'unsupported';

export interface DeviceCapabilities {
  tier: GraphicsTier;
  supportsWebGL2: boolean;
  maxDpr: number;
  prefersReducedMotion: boolean;
}

function detectWebGL2Support(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2'));
  } catch {
    return false;
  }
}

/**
 * Heuristic tiering based on signals the browser actually exposes.
 * `deviceMemory` and `hardwareConcurrency` are coarse and not universally
 * supported (notably absent on Safari) — treat this as a best-effort
 * optimization, not a guarantee, and always keep a reduced-motion/low-tier
 * path that looks intentional rather than broken.
 */
export function getDeviceCapabilities(): DeviceCapabilities {
  const prefersReducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const supportsWebGL2 = detectWebGL2Support();

  if (!supportsWebGL2) {
    return { tier: 'unsupported', supportsWebGL2: false, maxDpr: 1, prefersReducedMotion };
  }

  const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 4;

  let tier: GraphicsTier = 'medium';
  if ((deviceMemory && deviceMemory >= 8) || cores >= 8) tier = 'high';
  if ((deviceMemory && deviceMemory <= 2) || cores <= 2) tier = 'low';

  const maxDpr = tier === 'high' ? 2 : tier === 'medium' ? 1.5 : 1;

  return { tier, supportsWebGL2, maxDpr, prefersReducedMotion };
}
