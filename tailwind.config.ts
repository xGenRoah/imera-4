import type { Config } from 'tailwindcss';
import typographyPlugin from '@tailwindcss/typography';
import { breakpoints, containerWidths, radius } from './constants/design-tokens';

/** `hsl(var(--x) / <alpha-value>)` factory — keeps color defs one line each below. */
const hslVar = (variable: string) => `hsl(var(${variable}) / <alpha-value>)`;

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './three/**/*.{ts,tsx}',
    './providers/**/*.{ts,tsx}',
  ],
  theme: {
    screens: {
      xs: `${breakpoints.xs}px`,
      sm: `${breakpoints.sm}px`,
      md: `${breakpoints.md}px`,
      lg: `${breakpoints.lg}px`,
      xl: `${breakpoints.xl}px`,
      '2xl': `${breakpoints['2xl']}px`,
      '3xl': `${breakpoints['3xl']}px`,
    },
    extend: {
      colors: {
        background: hslVar('--color-background'),
        surface: hslVar('--color-surface'),
        'surface-elevated': hslVar('--color-surface-elevated'),
        glass: hslVar('--color-glass'),

        border: {
          DEFAULT: hslVar('--color-border'),
          strong: hslVar('--color-border-strong'),
        },

        text: {
          primary: hslVar('--color-text-primary'),
          secondary: hslVar('--color-text-secondary'),
          muted: hslVar('--color-text-muted'),
          inverse: hslVar('--color-text-inverse'),
        },

        gold: {
          DEFAULT: hslVar('--color-gold'),
          muted: hslVar('--color-gold-muted'),
        },
        silver: {
          DEFAULT: hslVar('--color-silver'),
          muted: hslVar('--color-silver-muted'),
        },

        focus: hslVar('--color-focus'),
        success: hslVar('--color-success'),
        warning: hslVar('--color-warning'),
        error: hslVar('--color-error'),
      },

      borderRadius: radius,

      maxWidth: {
        prose: containerWidths.prose,
        content: containerWidths.content,
        wide: containerWidths.wide,
      },

      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },

      // Fluid, clamp-based type scale: [fontSize, { lineHeight, letterSpacing }].
      // Scales smoothly between mobile (375px) and desktop (1920px) viewports
      // without breakpoint-jump artifacts.
      fontSize: {
        caption: ['clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem)', { lineHeight: '1.4', letterSpacing: '0.02em' }],
        'body-sm': ['clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)', { lineHeight: '1.6', letterSpacing: '0' }],
        body: ['clamp(1rem, 0.97rem + 0.15vw, 1.125rem)', { lineHeight: '1.65', letterSpacing: '0' }],
        'body-lg': ['clamp(1.125rem, 1.08rem + 0.2vw, 1.375rem)', { lineHeight: '1.6', letterSpacing: '-0.005em' }],
        h6: ['clamp(1.125rem, 1.08rem + 0.25vw, 1.375rem)', { lineHeight: '1.35', letterSpacing: '-0.01em' }],
        h5: ['clamp(1.375rem, 1.3rem + 0.35vw, 1.75rem)', { lineHeight: '1.3', letterSpacing: '-0.01em' }],
        h4: ['clamp(1.75rem, 1.6rem + 0.6vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.015em' }],
        h3: ['clamp(2.25rem, 2rem + 1vw, 3rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
        h2: ['clamp(2.75rem, 2.3rem + 1.8vw, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        h1: ['clamp(3.5rem, 2.7rem + 3.2vw, 5.5rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        display: ['clamp(4.5rem, 3.2rem + 5.2vw, 8rem)', { lineHeight: '0.98', letterSpacing: '-0.03em' }],
      },

      transitionTimingFunction: {
        standard: 'cubic-bezier(0.22, 1, 0.36, 1)',
        in: 'cubic-bezier(0.55, 0, 1, 0.45)',
        out: 'cubic-bezier(0, 0.55, 0.45, 1)',
        'in-out': 'cubic-bezier(0.65, 0, 0.35, 1)',
        signature: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },

      transitionDuration: {
        fast: '200ms',
        base: '350ms',
        slow: '600ms',
        slower: '900ms',
      },

      backdropBlur: {
        glass: '16px',
      },

      zIndex: {
        content: '10',
        sticky: '20',
        header: '40',
        overlay: '50',
        drawer: '60',
        modal: '70',
        toast: '80',
        tooltip: '90',
        cursor: '100',
        system: '9999',
      },
    },
  },
  // Disables Tailwind's generated `.container` utility class outright — the
  // site's horizontal-width/gutter system is the <Container> component
  // (components/layout/Container.tsx), not this core plugin. `theme.container`
  // only accepts customization of that utility's own behavior (it can't be
  // set to `false`); corePlugins is the actual API for turning it off.
  corePlugins: {
    container: false,
  },
  plugins: [typographyPlugin],
};

export default config;
