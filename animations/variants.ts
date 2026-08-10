import type { Variants } from 'framer-motion';
import { duration, easing } from '@/constants/design-tokens';

/**
 * Reusable Framer Motion variants, built from the shared duration/easing
 * tokens. Section components should compose these rather than hand-rolling
 * one-off transition objects, so a global motion retune is a one-file edit.
 */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.slow, ease: easing.signature },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: duration.base, ease: easing.standard },
  },
};

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});
