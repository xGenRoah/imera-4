# IMERA

Premium AI-powered web agency — production foundation.

This commit contains no marketing sections (Hero, Portfolio, Services,
Testimonials, etc.) by design. See [`ARCHITECTURE.md`](./ARCHITECTURE.md)
for the full design of every system: folder structure, design tokens,
theming, component library, state management, Three.js/animation
architecture, and the performance/accessibility/SEO strategy.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier (writes) |

## Stack

Next.js (App Router) · React · TypeScript · Tailwind CSS · GSAP · Lenis ·
Three.js · React Three Fiber · Drei · React Postprocessing · Framer Motion ·
Lucide Icons
