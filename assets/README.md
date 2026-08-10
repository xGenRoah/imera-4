# assets/

Source assets that go *through a build/optimization step* before shipping —
raw font files (if self-hosting instead of `next/font/google`), design
exports (Lottie JSON, SVG icon sources), and anything imported directly
into a component via a bundler `import`. Next.js will fingerprint and
optimize these at build time.

Contrast with `public/`: anything in `public/` is served byte-for-byte at a
fixed URL (favicons, `og-default.jpg`, downloadable files) and is never
imported into component code.

- `fonts/` — reserved for self-hosted font files if a future typeface isn't
  available via `next/font/google`.
- `images/` — source imagery imported directly into components (e.g. via
  `next/image`'s static import form, which gets automatic width/height +
  blur placeholder generation).
- `icons/` — one-off SVG sources that aren't part of the Lucide set.
