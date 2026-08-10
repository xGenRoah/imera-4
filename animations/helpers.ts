import { gsap } from './gsap';
import { duration, easing } from '@/constants/design-tokens';

/**
 * Factory for a GSAP timeline pre-configured with the house defaults.
 * Individual section animations (built later) should create their
 * timelines through this helper instead of calling `gsap.timeline()`
 * directly, so every timeline shares the same default ease unless it has a
 * specific reason not to.
 */
export function createTimeline(vars?: gsap.TimelineVars): gsap.core.Timeline {
  return gsap.timeline({
    defaults: { duration: duration.base, ease: easing.standard.join(',') as gsap.EaseString },
    ...vars,
  });
}

/**
 * Splits an element's text into span-wrapped words for reveal animations.
 * Intentionally dependency-free (no SplitText, which is a paid GSAP club
 * plugin) — reaches for the DOM directly and restores original content on
 * cleanup so it's safe to call from a useEffect/useGSAP hook.
 */
export function splitWords(element: HTMLElement): { words: HTMLElement[]; revert: () => void } {
  const original = element.innerHTML;
  const text = element.textContent ?? '';

  element.innerHTML = text
    .split(/(\s+)/)
    .map((chunk) => (chunk.trim() === '' ? chunk : `<span class="inline-block will-change-transform">${chunk}</span>`))
    .join('');

  const words = Array.from(element.querySelectorAll('span'));

  return {
    words,
    revert: () => {
      element.innerHTML = original;
    },
  };
}
