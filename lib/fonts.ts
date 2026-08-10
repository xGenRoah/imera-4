import { Fraunces, Inter, IBM_Plex_Mono } from 'next/font/google';

/**
 * Fraunces — a high-contrast, opinionated serif with real optical sizing.
 * Used exclusively for display/heading roles. Its ink-trap detailing at
 * large sizes is the typographic "signature" of the brand — it should
 * never appear at body-text sizes, where it loses that character.
 *
 * `weight: 'variable'` (not a discrete array) is required here — next/font
 * only allows `axes` (opsz/SOFT/WONK, which this relies on for the italic
 * "soft" personality at display sizes) on the true variable font; standard
 * CSS `font-weight` values still work as expected against a variable font,
 * interpolated along its `wght` axis rather than switching between static
 * weight files.
 */
export const fontDisplay = Fraunces({
  subsets: ['latin'],
  axes: ['opsz', 'SOFT', 'WONK'],
  weight: 'variable',
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

/**
 * Inter — neutral, highly legible workhorse for body copy, UI labels, and
 * navigation. Deliberately restrained so it never competes with Fraunces.
 */
export const fontBody = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-body',
  display: 'swap',
});

/**
 * IBM Plex Mono — used for data, code, coordinates, and any "system"
 * voice moments (e.g. project metadata, timestamps) that want a technical
 * counterpoint to the editorial serif/sans pairing.
 */
export const fontMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

/** Combined class string — spread onto <html> in the root layout. */
export const fontVariables = `${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`;
