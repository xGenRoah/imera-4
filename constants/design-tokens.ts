/**
 * Design tokens — the single source of truth for every measurement, timing,
 * and easing value used across the site.
 *
 * Color lives in CSS custom properties (see styles/theme.css) because color
 * needs to be themeable at runtime without a JS round-trip. Everything here
 * is a static value that's safe to import into Tailwind config, GSAP
 * timelines, Framer Motion variants, and React components alike — one
 * number, one name, used everywhere.
 *
 * Rule of thumb: if a designer would call it out on a spec sheet, it belongs
 * in this file, not hard-coded in a component.
 */

/** Pixel breakpoints. Mirrored into tailwind.config.ts `screens`. */
export const breakpoints = {
  xs: 375,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
  /** Ultra-wide / cinema displays — the hero WebGL scene gets extra breathing room here. */
  '3xl': 1920,
} as const;

/** Max content widths per layout context. Drives the `<Container>` primitive. */
export const containerWidths = {
  /** Long-form copy: legal pages, article body. */
  prose: '720px',
  /** Standard marketing content. */
  content: '1120px',
  /** Full-bleed editorial sections, portfolio grids. */
  wide: '1440px',
  /** Hero / WebGL canvas stage. */
  full: '100%',
} as const;

/** Semantic vertical rhythm for page sections, layered on top of Tailwind's 4px scale. */
export const sectionSpacing = {
  sm: { base: '4rem', lg: '6rem' },
  md: { base: '6rem', lg: '9rem' },
  lg: { base: '8rem', lg: '12rem' },
} as const;

/** Border radius scale. Deliberately restrained — the brand leans hairline, not rounded. */
export const radius = {
  none: '0px',
  sm: '2px',
  md: '4px',
  lg: '8px',
  xl: '16px',
  full: '9999px',
} as const;

/**
 * Motion durations in seconds (GSAP/Framer convention). Named by intent, not
 * by length, so a future redesign can retune the feel without touching
 * every call site.
 */
export const duration = {
  instant: 0.1,
  fast: 0.2,
  base: 0.35,
  slow: 0.6,
  slower: 0.9,
  /** Large-scale hero / page-transition reveals. */
  cinematic: 1.4,
} as const;

/**
 * Easing curves, expressed as cubic-bezier arrays (GSAP/Framer compatible)
 * and mirrored as CSS strings for pure-CSS transitions in styles/theme.css.
 */
export const easing = {
  standard: [0.22, 1, 0.36, 1],
  in: [0.55, 0, 1, 0.45],
  out: [0, 0.55, 0.45, 1],
  inOut: [0.65, 0, 0.35, 1],
  /** The house curve — a slow-starting, confident expo-out used for signature reveals. */
  signature: [0.16, 1, 0.3, 1],
} as const;

/** CSS-string form of the same curves, for globals.css / inline styles. */
export const easingCss = {
  standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
  in: 'cubic-bezier(0.55, 0, 1, 0.45)',
  out: 'cubic-bezier(0, 0.55, 0.45, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
  signature: 'cubic-bezier(0.16, 1, 0.3, 1)',
} as const;

/**
 * z-index layers. Centralized so two features never silently fight over the
 * same stacking context — always import from here, never write a raw number.
 */
export const zIndex = {
  base: 0,
  content: 10,
  stickyElement: 20,
  header: 40,
  overlay: 50,
  drawer: 60,
  modal: 70,
  toast: 80,
  tooltip: 90,
  cursor: 100,
  /** Age gate, boot/loader screen — above absolutely everything. */
  system: 9999,
} as const;

/** Opacity scale for non-color state expression (disabled, hover overlays, scrims). */
export const opacity = {
  disabled: 0.4,
  muted: 0.6,
  hoverOverlay: 0.08,
  scrim: 0.72,
} as const;

export type Breakpoint = keyof typeof breakpoints;
export type Duration = keyof typeof duration;
export type Easing = keyof typeof easing;
export type ZIndexLayer = keyof typeof zIndex;
