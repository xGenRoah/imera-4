# IMERA — Architecture

This is the foundation commit. No marketing sections (Hero, Portfolio,
Services, Testimonials, etc.) exist yet — everything here is the substrate
those sections will be built on top of, without requiring rewrites.

---

## 1. Folder structure — why each one exists

```
app/                  Next.js App Router: routes, layouts, metadata, route-level UI
components/
  ui/                 Generic, page-agnostic primitives (Button, Card, Badge…)
  layout/             Structural primitives (Header, Footer, Container, Section, Grid)
  shared/              Cross-cutting composed components (Typography, ErrorState, EmptyState)
hooks/                 Reusable React hooks with no page-specific knowledge
lib/                   App-integration utilities — things that import Next.js/React/3rd-party SDKs
styles/                CSS partials composed into app/globals.css (theme vars, reset, utilities)
animations/            GSAP/Lenis/Framer setup, registration, and reusable motion utilities
three/                 All WebGL — organized by role (components/scenes/materials/shaders/utils)
constants/             Static, literal values with no logic (tokens, routes, z-index)
types/                 Shared TypeScript contracts used across features
utils/                 Pure functions — no framework or SDK imports, input in / output out
providers/             React Context providers + the AppProviders composition root
data/                  Static content data (nav links) — the seam where a future CMS plugs in
config/                Site-wide configuration objects (site.ts, seo.ts)
assets/                Build-time assets (imported into components, get bundler optimization)
public/                Runtime static files (served byte-for-byte at a fixed URL)
```

**`lib/` vs `utils/`** is the one distinction worth calling out explicitly,
because it's the one most codebases blur: `lib/` may import Next.js, React,
or any third-party SDK (`lib/fonts.ts` uses `next/font`, `lib/metadata.ts`
returns a Next.js `Metadata` type). `utils/` is framework-free — a function
you could paste into a plain Node script and run. When in doubt: "does this
need to know it's running inside Next.js?" — yes → `lib/`, no → `utils/`.

**`constants/` vs `config/` vs `data/`** is the second distinction: `constants/`
holds literal values with zero business meaning beyond themselves (a
z-index number, a breakpoint). `config/` holds structured, site-identity
configuration (the site's name, URL, social links). `data/` holds actual
*content* — today just navigation links, later the seam a CMS integration
replaces (`data/navigation.ts` could become a `getNavigation()` fetch
without any component that consumes it changing).

---

## 2. File tree

```
imera/
├── app/
│   ├── layout.tsx              Root layout — fonts, providers, Header/Footer
│   ├── page.tsx                 Homepage route shell
│   ├── globals.css              Composes styles/theme.css + reset.css + utilities.css
│   ├── not-found.tsx            Global 404
│   ├── error.tsx                Global error boundary
│   ├── loading.tsx              Global route loading UI
│   ├── sitemap.ts               Generated sitemap.xml
│   ├── robots.ts                Generated robots.txt
│   ├── manifest.ts              Generated web app manifest
│   └── (routes)/
│       ├── projects/
│       │   ├── page.tsx
│       │   └── [slug]/page.tsx
│       ├── services/
│       │   ├── page.tsx
│       │   └── [slug]/page.tsx
│       ├── about/page.tsx
│       ├── contact/page.tsx
│       └── legal/
│           ├── privacy-policy/page.tsx
│           └── terms/page.tsx
├── components/
│   ├── ui/          Button, Badge, Tag, Card, Divider, IconWrapper, Loader
│   ├── layout/       Header, Footer, Navigation, Container, Section, Grid
│   └── shared/       Typography (Heading/Text/Eyebrow), ErrorState, EmptyState
├── hooks/            useMounted, useMediaQuery, useReducedMotion, useLenis, useScrollProgress
├── lib/              fonts.ts, utils.ts (cn), metadata.ts
├── styles/           theme.css, reset.css, utilities.css
├── animations/       gsap.ts, lenis.ts, variants.ts, helpers.ts
├── three/
│   ├── components/Canvas.tsx
│   ├── scenes/ (empty — scaffolding)
│   ├── materials/ (empty — scaffolding)
│   ├── shaders/ (empty — scaffolding)
│   └── utils/performance.ts
├── constants/        design-tokens.ts, routes.ts
├── types/            navigation.ts, project.ts, seo.ts, index.ts
├── utils/            formatters.ts
├── providers/         ThemeProvider, LenisProvider, NavigationProvider, ModalProvider, index.tsx
├── data/             navigation.ts
├── config/           site.ts, seo.ts
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

## 3. Routing architecture

Built on the App Router with a `(routes)` route group holding every
top-level marketing route, keeping `app/` root reserved for framework-level
files (layout, error boundaries, metadata generators). Route groups don't
affect the URL, so `app/(routes)/about/page.tsx` still serves `/about`.

| Route | File | Notes |
|---|---|---|
| `/` | `app/page.tsx` | Homepage |
| `/projects` | `(routes)/projects/page.tsx` | Portfolio index |
| `/projects/[slug]` | `(routes)/projects/[slug]/page.tsx` | Dynamic case study; calls `notFound()` until real data exists |
| `/services` | `(routes)/services/page.tsx` | Services index |
| `/services/[slug]` | `(routes)/services/[slug]/page.tsx` | Dynamic service detail |
| `/about` | `(routes)/about/page.tsx` | |
| `/contact` | `(routes)/contact/page.tsx` | |
| `/legal/privacy-policy`, `/legal/terms` | `(routes)/legal/*/page.tsx` | |

**Future expansion** follows the same pattern: a new top-level page is a new
folder in `(routes)/`; a new content type with detail pages (e.g. a future
`/insights` blog) gets its own `[slug]` dynamic segment and a matching type
in `types/`, mirroring how `projects` and `services` are structured. Every
route's `href` is sourced from `constants/routes.ts` — no route path is
ever hand-typed as a string in a component.

Every page exports `generateMetadata`/`metadata` via `buildMetadata()`
(`lib/metadata.ts`), which is also what feeds `app/sitemap.ts`.

---

## 4–6. Design system, theme, Tailwind

**Color** lives in `styles/theme.css` as raw HSL channels on `:root`, which
`tailwind.config.ts` reads via `hsl(var(--x) / <alpha-value>)` — this is
the *only* place color is defined, enabling Tailwind's alpha modifiers
(`bg-gold/10`) without a second color source to keep in sync.

**Palette** — a warm, near-black editorial ground with two restrained
metallic accents: champagne gold (primary interactive/brand signal) and
brushed silver (secondary emphasis). No other saturated hue appears in the
system outside of feedback states (success/warning/error).

**Non-color tokens** (spacing rhythm, radius, duration, easing, z-index,
breakpoints, opacity) live in `constants/design-tokens.ts` as plain TS —
imported directly into `tailwind.config.ts`'s `screens`, into GSAP
timelines, and into Framer Motion variants, so a single number change (e.g.
retuning `duration.slow`) propagates everywhere it's used.

**Typography** is a fluid, `clamp()`-based scale (`display` down to
`caption`) defined once in `tailwind.config.ts` — see `components/shared/Typography.tsx`
for how semantic heading level and visual size are deliberately decoupled.

**Radius** is intentionally restrained (0–16px, plus `full` for pills) —
the brand leans hairline-and-flat, not soft/rounded.

**Shadows** are not a token category. On a near-black ground, drop shadows
read as almost invisible; elevation is instead communicated through
`surface` → `surface-elevated` background steps and `border`/`border-strong`
opacity, which is why there's a surface *scale* rather than a single
"card background" color.

**Tailwind config** (`tailwind.config.ts`) turns `container: false` (the
`<Container>` component owns max-width/gutters instead of Tailwind's
built-in utility, so that logic lives in one composable place) and extends
`colors`, `fontSize`, `borderRadius`, `transitionTimingFunction`,
`transitionDuration`, and `zIndex` entirely from the token files above —
no ad hoc values.

---

## 7. Global CSS

`app/globals.css` is the single file Next.js loads, and its only job is to
run Tailwind's three layers and then `@import` three partials in order:

1. `styles/theme.css` — CSS custom properties (must load first; everything else references these variables)
2. `styles/reset.css` — a deliberately small modern reset
3. `styles/utilities.css` — scrollbar, selection, focus-visible, `prefers-reduced-motion`, `.skip-link`

Component-level styling is Tailwind classes, not new global CSS — these
three partials only hold things Tailwind utilities can't express (browser
chrome, global media-query behavior).

---

## 8–9. Typography & layout systems

`components/shared/Typography.tsx` exports `Heading`, `Text`, and `Eyebrow`.
`Heading`'s `as` (semantic level) and `size` (visual scale) are independent
props — a section can render an `<h2>` at `display` size without breaking
document outline/accessibility.

`components/layout/` holds the three layout primitives every section
composes from: `Container` (max-width + gutters, four width presets),
`Section` (vertical rhythm via the `spacing` token, not raw `py-*`), and
`Grid` (a single mobile→`lg` responsive breakpoint, avoiding the
accumulation of bespoke `md:grid-cols-*` overrides per section).

---

## 10. Reusable components

All in `components/ui/` and `components/layout/`, all page-agnostic:
`Header`, `Navigation`, `Footer`, `Container`, `Section`, `Button`, `Card`,
`Badge`, `Tag`, `Divider`, `Grid`, `IconWrapper`, `Loader`, `ErrorState`,
`EmptyState`, plus the Typography trio. Every one accepts `className` and
merges it via `cn()` (`lib/utils.ts`, `clsx` + `tailwind-merge`), so a
consumer's override always wins over the component's default without
specificity fights.

`Button` is a single primitive that renders `<Link>` when given `href` and
a native `<button>` otherwise — deliberately avoiding the common
`Button`/`LinkButton` split that causes two divergent styles to drift over
time.

---

## 11. State management architecture

State is split by *lifetime and scope*, not centralized into one store —
this app has no need for Redux/Zustand-scale global state yet, and adding
one prematurely would be the wrong trade for a marketing site:

| State | Owner | Why |
|---|---|---|
| Theme | `providers/ThemeProvider.tsx` | Single-theme today, but centralized so a future light mode is a one-file change, not a grep |
| Navigation (mobile menu open/close, active route) | `providers/NavigationProvider.tsx` | Needs route-change awareness (`usePathname`) to auto-close, which is specific enough to deserve its own provider rather than living in generic UI state |
| Modal / dialog | `providers/ModalProvider.tsx` | Generic content-agnostic portal target — modal *plumbing* is decoupled from modal *content*, which gets built later |
| Project Drawer | Not yet built | Will follow the same pattern as `ModalProvider` once project case studies exist — a dedicated provider if its open/close semantics diverge from a generic modal (e.g. needs to preserve scroll position of an underlying grid), otherwise it reuses `ModalProvider` directly |
| Age Gate | Not yet built | If required, mounts as a top-level gate in `app/layout.tsx` above `<AppProviders>`, persisting confirmation to `localStorage` — deliberately not a Context, since nothing else in the tree needs to react to it beyond a single boolean render gate |
| Future CMS data | `data/` → will become fetch calls | Route-level `page.tsx` files stay server components and fetch directly; no global client store is introduced for content that's naturally request-scoped |
| Scroll (Lenis instance) | `providers/LenisProvider.tsx` | Needs a single instance shared app-wide; exposed via `useLenis()` |

All providers compose in one place — `providers/index.tsx`'s `AppProviders`
— so the nesting order is visible in a single file instead of accreting
inside `app/layout.tsx`.

---

## 12. Three.js architecture (structure only — no scene built)

- **`three/components/Canvas.tsx`** — the single entry point every future
  scene renders into. Owns: SSR/mount safety (WebGL never initializes
  server-side), device-tier gating (renders a `fallback` on unsupported or
  reduced-motion devices instead of paying for a WebGL context), and
  adaptive DPR via drei's `<PerformanceMonitor>`, which steps quality down
  in response to real measured frame time rather than a fixed guess.
- **`three/scenes/`** — one file per composed scene (e.g. a future
  `HeroScene.tsx`). Always lazy-loaded via `next/dynamic({ ssr: false })` at
  its call site. Owns its own camera/lighting; reads device capability to
  scale its own complexity.
- **`three/materials/`** — custom `shaderMaterial()` definitions, named
  after the effect they implement, not the scene that first uses them, so
  they're reusable across scenes.
- **`three/shaders/`** — raw `.vert`/`.frag` GLSL, imported as strings via
  the `asset/source` webpack rule added in `next.config.mjs`.
- **`three/utils/performance.ts`** — `getDeviceCapabilities()`, the single
  signal every layer above reads to decide quality/whether to render at all.

**Lighting/materials/postprocessing philosophy** (to guide the scene work
that comes next): favor a small number of physically-plausible lights over
many; prefer baked/procedural detail (custom shaders) over heavy texture
memory; keep `@react-three/postprocessing` passes to what's visually
load-bearing (e.g. a single bloom or chromatic aberration pass for the hero
moment) rather than stacking effects, both for GPU cost and because
restraint matches the brand's minimal direction.

**Interaction strategy**: pointer-reactive scenes should read normalized
pointer position via a drei helper (`useMouse` pattern) rather than raw
`mousemove` listeners in the scene itself, and should always have a
non-interactive idle state so the scene reads as intentional even before
user input.

**Asset organization**: GLTF/texture assets that scenes load go in
`public/` (so they're fetched, not bundled) under a `public/models/` or
`public/textures/` folder introduced when the first scene needs one —
deliberately not created empty now, to avoid an unused folder with no
naming convention established by real content.

---

## 13. Animation architecture (structure only — nothing animated)

- **`animations/gsap.ts`** — the only place `gsap` is imported from
  directly; registers `ScrollTrigger` + `ScrollToPlugin` once, guarded for
  SSR. Every component imports `{ gsap, ScrollTrigger }` from here, never
  from the `gsap` package directly.
- **`animations/lenis.ts`** — `createLenis()` factory with the house scroll
  feel (duration, easing) tuned in one place.
- **`providers/LenisProvider.tsx`** — owns the single Lenis instance,
  driven off `gsap.ticker` (not its own `requestAnimationFrame` loop) so
  Lenis and ScrollTrigger read from the same clock and never drift out of
  sync — the documented, correct way to pair these two libraries. Skips
  instantiating Lenis entirely when `prefers-reduced-motion` is set,
  falling back to native scroll.
- **`animations/variants.ts`** — reusable Framer Motion `Variants`
  (`fadeUp`, `fadeIn`, `staggerContainer`) built from the shared
  duration/easing tokens, for the simpler, non-scroll-triggered
  micro-interactions Framer is better suited to than GSAP.
- **`animations/helpers.ts`** — `createTimeline()` (a GSAP timeline factory
  pre-configured with house defaults) and `splitWords()` (a dependency-free
  text-split for reveal animations, avoiding the paid GSAP Club plugin
  SplitText).
- **`hooks/useReducedMotion.ts`** — the JS-side counterpart to the CSS
  `prefers-reduced-motion` handling in `styles/utilities.css`; every GSAP
  timeline and R3F animation loop built later should branch on this and
  jump straight to the end state when true.

**Division of labor going forward**: GSAP + ScrollTrigger for
scroll-linked/pinned/scrubbed animation (the site's primary motion
language, per the brief's cinematic direction); Framer Motion reserved for
simpler mount/unmount and hover-state transitions where its declarative
variants model is a better fit than a GSAP timeline.

---

## 14. Performance strategy

- **Code splitting** — every WebGL scene and any GSAP-heavy, above-the-fold-irrelevant
  component is loaded via `next/dynamic({ ssr: false, loading: … })`, never
  a static import at the top of a page.
- **Images** — exclusively via `next/image`; `next.config.mjs` configures
  AVIF/WebP output and a real `deviceSizes`/`imageSizes` ladder rather than
  the framework defaults.
- **Fonts** — `next/font/google` in `lib/fonts.ts` (self-hosted, zero
  layout shift, no external request) rather than a `<link>` to Google
  Fonts.
- **Tree-shaking / bundle size** — `optimizePackageImports` is enabled for
  `lucide-react` and `@react-three/drei` in `next.config.mjs`, since both
  ship many named exports and benefit from Next's automatic per-import
  chunking.
- **Memoization** — reserved for components with real recomputation cost
  (WebGL geometry/material construction, large derived lists) — not applied
  reflexively to presentational components, which would add complexity
  without a measured benefit.
- **GPU cost** — governed by `three/utils/performance.ts`'s device tiering:
  DPR capping, adaptive quality step-down via `<PerformanceMonitor>`, and a
  static-fallback path for unsupported/reduced-motion devices.
- **Target**: Lighthouse 95+ across Performance/Accessibility/Best
  Practices/SEO — the header's scroll listener uses a `passive: true`
  listener, Lenis is `autoRaf: false` (driven by the existing GSAP ticker
  instead of a second RAF loop), and no client-side state is created above
  what's described in §11.

---

## 15. Accessibility strategy

- **Semantic HTML** — `Section` defaults to `<section>`, `Header`/`Footer`
  render landmark elements, heading levels in `Typography.tsx` are always
  explicit and never skipped by a component's default.
- **Skip link** — `.skip-link` in `styles/utilities.css`, rendered as the
  first focusable element in `app/layout.tsx`, targeting `#main-content`.
- **Keyboard navigation** — the mobile menu toggle is a real `<button>`
  with `aria-expanded`/`aria-controls`; all interactive primitives (`Button`,
  `Navigation` links) are native `<button>`/`<a>` elements, never a `<div
  onClick>`.
- **Focus management** — `:focus-visible` is styled globally in
  `styles/utilities.css` with a visible gold outline; `:focus` (mouse-driven)
  is suppressed so keyboard users get a clear indicator without a
  mouse-click outline flash.
- **Reduced motion** — enforced at three layers: CSS
  (`prefers-reduced-motion` media query zeroing animation/transition
  duration), Lenis (never instantiated when the preference is set), and
  the `useReducedMotion()` hook every future GSAP/R3F animation should
  check before running.
- **Color contrast** — `text-secondary` (68% lightness) and `text-muted`
  (46% lightness) against the 5%-lightness background were chosen to clear
  WCAG AA at body-text sizes; verify any new token pairing against a
  contrast checker before use.
- **Screen readers** — `Loader` uses `role="status"` + `aria-live="polite"`;
  decorative SVG accents (e.g. the nav underline) are marked
  `aria-hidden="true"`.

---

## 16. SEO strategy

- **Metadata** — every route calls `buildMetadata()` (`lib/metadata.ts`),
  which sets title, description, canonical URL, and robots directives
  consistently. The root layout sets the title template and site-wide
  fallback once.
- **Open Graph / Twitter Cards** — generated by the same `buildMetadata()`
  call, defaulting to `config/seo.ts`'s `defaultImage` when a route doesn't
  supply one.
- **Structured data** — not yet emitted (no Organization/WebSite JSON-LD in
  this foundation commit); the natural home for it is a `<script
  type="application/ld+json">` in `app/layout.tsx` once final brand details
  (logo URL, social profiles) are confirmed — `config/site.ts` already
  holds the fields (`social`, `contact`) that JSON-LD would consume.
- **`robots.txt` / `sitemap.xml`** — generated (`app/robots.ts`,
  `app/sitemap.ts`), not static files, so they can never silently drift
  from `constants/routes.ts`.
- **Canonical URLs** — set per-route inside `buildMetadata()` from
  `siteConfig.url` + the route's `path`, so there's one formula for every
  canonical tag on the site.
- **Performance-as-SEO** — covered by §14; Core Web Vitals are themselves a
  ranking factor, which is why font/image/script strategy is treated as an
  SEO concern, not only a UX one.

---

## What's deliberately not here

No page sections, no page copy beyond placeholder route labels, no scene
content, no animation timelines, no age gate, no project drawer, no
structured data, no CMS integration. Each of those is a well-defined
extension point in the systems above — building any of them should never
require touching `tailwind.config.ts`, the provider composition, the
routing structure, or the Three.js/animation wiring.

---

## Commit #2 — build log

Everything above is unchanged from Commit #1. This section documents what
was added on top of it, and the handful of deliberate, additive extensions
made to existing files.

**New folder**: `components/sections/` — page-specific composed sections
(`Hero`, `FeaturedWork`, `ProjectCard`, `ProjectVisual`, `CaseStudyGallery`,
`NextProject`). Commit #1 didn't define this folder because no sections
existed yet; it follows the same generic/structural/shared split already
established in `components/` — `ui` and `layout` stay page-agnostic,
`sections` is where page-specific composition happens.

**New files**:
- `hooks/useAgeVerification.ts`, `hooks/useMagnetic.ts`
- `components/shared/AgeGate.tsx`
- `components/ui/Magnetic.tsx`
- `three/scenes/HeroScene.tsx` — the hero's obsidian sphere + orbital rings
- `data/projects.ts` — case-study content (see the file header for the
  CMS-migration seam)
- `app/(routes)/projects/page.tsx` and `app/(routes)/projects/[slug]/page.tsx`
  — filled in from their Commit #1 stubs

**Additive edits to existing files** (no existing behavior removed or
redesigned):
- `types/project.ts` — added optional `challenge` / `approach` / `solution`
  fields to `ProjectDetail`, needed for the full case-study narrative
  layout. Optional, so any code written against the Commit #1 shape still
  compiles unchanged.
- `components/layout/Navigation.tsx` — inline-variant links now wrap in
  `<Magnetic>`; the overlay variant is untouched.
- `components/layout/Header.tsx` — wordmark now wraps in `<Magnetic>`.
- `app/layout.tsx` — mounts `<AgeGate />` above `<AppProviders>`, exactly
  as specified in the Commit #1 state-management plan.
- `app/page.tsx` — composes `<Hero />` and `<FeaturedWork />`; the
  Commit #1 placeholder body is gone, the metadata block is untouched.

**Hero WebGL decision worth calling out**: the sphere/rings scene uses
`@react-three/drei`'s `<Environment>` + `<Lightformer>` to bake a small
procedural studio-lighting rig into an environment map, rather than
fetching an external HDRI. This was a deliberate trade for the "no bright
glow, no plasma, restrained" brief — it keeps every highlight's intensity
and color under explicit control in code, and keeps the scene free of a
runtime network dependency.

**Not yet built** (next commit): Services (bento grid), Process (timeline),
About, Studio Principles, FAQ, Contact, and the footer's remaining polish
(local time, back-to-top). The homepage composition in `app/page.tsx` is
structured so each of those is one more `<Section />` import appended in
place — see the comment left in that file.

---

## Commit #3 — refinement pass

A senior-level audit of everything built in Commits #1–2. No new sections,
no new pages — only fixes and restraint applied to what already existed.
Services/Process/About/Principles/FAQ/Contact don't exist yet, so those
audit categories weren't applicable this pass; everything below concerns
the Age Gate, Header, Hero, Featured Work, and the Work/case-study routes.

**Real bug fixed**: `three/scenes/HeroScene.tsx`'s tap-ripple listener was
attached inside a `useMemo` for its cleanup return value — React never
calls a `useMemo` cleanup function, so the `pointerdown` listener leaked on
every remount. Moved to `useEffect`, where cleanup is guaranteed.

**WebGL performance**:
- `three/components/Canvas.tsx` gained a `paused` prop (sets
  `frameloop="never"`) and is now unconditionally `aria-hidden` — every
  scene on this site is decorative, never the sole carrier of information.
- New `hooks/useInView.ts` (IntersectionObserver-based, no scroll
  listener) drives that pause from `Hero.tsx`: the sphere/rings stop
  rendering once scrolled well out of view instead of costing GPU time
  indefinitely.
- New `hooks/useIdleMount.ts` defers the scene's first mount until the
  browser is idle (bounded by a timeout), so first paint of the headline
  and CTAs never waits on Three.js's parse/compile cost.
- `HeroScene.tsx` now skips the `<Environment>`/`<Lightformer>` bake
  entirely on low-tier devices (the most expensive part of the scene to
  compute) and dropped the inert `castShadow`/`receiveShadow` props (no
  shadow map was ever enabled on the renderer, so they did nothing).

**Hero material/composition**: ring radii were pulled in and the whole
rig scaled to 0.92 so the outermost ring stays inside the camera frustum
with margin at every point in its rotation — the previous framing could
clip at certain angles. Camera moved to a scene-owned
`<PerspectiveCamera makeDefault>` per the Commit #1 three/scenes/README
guidance, rather than relying on the shared wrapper's generic default.
Lightformer intensities, ring speeds, and clearcoat were all pulled back
roughly 30–40% — restrained per the brief, not idle.

**Hero → Work continuity**: the hero now eases opacity/scale down (subtle
— a few percent) via a scrubbed ScrollTrigger as it scrolls past the
viewport top, so the transition into Featured Work reads as one surface
rather than a hard page boundary. Kept to a DOM-level CSS transform
(cheap, GPU-composited) rather than piping live scroll state into the R3F
tree — React Context doesn't cross the Canvas reconciler boundary without
an explicit bridge, and per-frame state updates into a WebGL scene would
have cost far more than the effect is worth.

**Loading**: `SceneFallback` now has responsive max-widths
(`max-w-xs`→`sm:max-w-sm`→`lg:max-w-lg`) matching the real canvas at every
breakpoint, closing a mobile CLS gap where the two sizes previously
diverged.

**Case-study & Featured Work polish**:
- Both `ProjectCard` and `CaseStudyGallery` scroll-reveals now fire
  `once: true` — previously, scrolling back up and back down re-triggered
  the animation on every re-entry, which read as jittery rather than
  intentional.
- Entrance animations now alternate a small horizontal offset and tilt by
  index, so a run of cards doesn't read as one animation mechanically
  repeated, while duration/easing stay identical across all of them —
  variation without inconsistency.
- `ProjectCard`'s pointer tilt was pulled back (8°→6°, 1.02→1.015 scale)
  per the brief's "keep the effects subtle," and gained a real
  `pointerdown`/`pointerup` press state for tactile click feedback, which
  was missing entirely before.

**Mobile/spacing**: `Footer`'s brand column now spans the full row on
mobile/tablet (`col-span-2 lg:col-span-1`) instead of being cramped into
half of a two-column grid alongside the first nav column.

---

## Commit #3 — stability audit + remaining sections built

Two things happened in this commit: a real, tool-verified stability audit
(not a guessed one — see below), and the rest of the site was built out:
Services, Process, About, Studio Principles, FAQ, Contact, and the
remaining Footer features (local time, back-to-top).

### Stability audit — verified by actually running the tools

Every item below was found by running `npm install`, `tsc --noEmit`,
`eslint`, and `next build` for real against this repository, not by
inspection alone.

**Dependency health**: `package.json` pinned `react`/`react-dom` to `^19`
but `@react-three/fiber@^8` (the version pinned alongside it) peer-depends
on `react ^18`. A clean `npm install` would fail with `ERESOLVE` and
require `--legacy-peer-deps` to work around — exactly what a "normal `npm
install` from a clean environment" (the standard this project is held to)
rules out. Fixed by upgrading the whole R3F stack to its React-19-compatible
majors: `@react-three/fiber ^9.7.0`, `@react-three/drei ^10.7.8`,
`@react-three/postprocessing ^3.0.4`. Re-verified with a real clean
install (`rm -rf node_modules package-lock.json && npm install`) — no
flags needed, `package-lock.json` regenerated and committed.

**`tsc --noEmit` found and fixed**:
- `providers/LenisProvider.tsx` — `useRef<T>()` called with zero arguments
  where `T` didn't include `undefined`; needs an explicit initial value.
- `hooks/useIdleMount.ts` — `'requestIdleCallback' in window` is a
  property that's unconditionally present in the `dom` lib's `Window`
  type, so TypeScript proved the fallback branch unreachable and narrowed
  `window` to `never` there. Switched to a `typeof window.requestIdleCallback
  === 'function'` runtime check, which doesn't trigger that narrowing.
- `three/scenes/HeroScene.tsx` — two `noUncheckedIndexedAccess` gaps on
  `impulses.current[index]` (that tsconfig flag is on; array access
  returns `T | undefined`), plus React 19's stricter ref-callback typing
  (a callback returning a non-function value can now be mistaken for an
  attempted cleanup-function return).
- `components/layout/Container.tsx`, `Section.tsx`, `components/ui/Card.tsx`,
  `components/shared/Typography.tsx` — the generic polymorphic `as`-prop
  pattern hits a genuine, well-known TypeScript limitation: the compiler
  can't verify spread props against a not-yet-resolved generic element
  type at the JSX call site. Fixed with a single, explicitly-commented
  `as any` cast scoped to the `Component` variable in each file — the
  same escape hatch used internally by most component libraries that
  support this pattern. Every *caller* of these components still gets
  fully narrowed prop types from `ContainerProps<T>` etc.; only this one
  internal line loses type coverage.
- `tailwind.config.ts` — `theme.container: false` doesn't disable
  anything; `theme.container` only accepts a customization object. The
  real API for turning off the `.container` utility is
  `corePlugins.container: false` at the config root. This was a genuine
  logic bug from Commit #1, not just a type error — the utility class was
  being generated the whole time.

**`eslint` couldn't run at all** before this commit: ESLint 9 requires
flat config, and the repo shipped a legacy `.eslintrc.json`. `next lint`
has its own compatibility shim that would have silently masked this, but
any CI pipeline or editor integration calling `eslint` directly would fail
outright. Migrated to `eslint.config.mjs` via `@eslint/eslintrc`'s
`FlatCompat` — the migration path Next.js itself documents for v9, wrapping
the same `next/core-web-vitals`/`next/typescript` rulesets `.eslintrc.json`
used. Lint then surfaced and fixed: a `require()`-style import in
`tailwind.config.ts` (switched to a proper ESM import), an anonymous
default export in `postcss.config.mjs`, an unused `ScrollTrigger` import
in `Hero.tsx`, and an unused `eslint-disable` directive in `lib/contact.ts`.

**`next build` (the real one) found and fixed**:
- `lib/fonts.ts` — Fraunces was configured with both `axes` (a
  variable-font-only feature, used here for the optical-size and
  soft/wonk personality axes) and a discrete `weight` array, which
  next/font rejects outright. Fixed by requesting `weight: 'variable'`
  instead — standard CSS `font-weight` still works against a variable
  font, interpolated along its `wght` axis, so no consuming code changed.
- Both dynamic routes (`app/(routes)/projects/[slug]/page.tsx`,
  `app/(routes)/services/[slug]/page.tsx`) typed `params` as a plain
  object — correct in Next 14, a hard error in Next 15, where `params`
  (and `searchParams`) became `Promise`-wrapped. Both routes' page
  components and `generateMetadata` functions are now `async` and `await
  params`.
- `constants/routes.ts` — `next.config.mjs`'s `typedRoutes: true`
  validates every `<Link href>` against a generated literal-route type.
  `routes.project`/`routes.service` returned a template-literal
  expression, but without an explicit return-type annotation TypeScript
  widens that inference to plain `string`, which fails validation. Fixed
  by annotating the exact return type (e.g. `` `/projects/${string}` ``)
  on both functions.
- `components/layout/Navigation.tsx`, `Footer.tsx`, `components/ui/Button.tsx`
  — same `typedRoutes` validation, hit at a different boundary: `NavLink.href`
  and `Button`'s `href` prop are deliberately generic `string` (a nav-data
  array mixes internal routes with external social URLs; `Button` must be
  able to link anywhere). Cast to Next's own `Route` escape-hatch type at
  exactly these three render sites — the same "narrow blast radius,
  explicitly justified" pattern as the polymorphic-component `any` casts
  above, not a blanket type-safety opt-out.

After all of the above, `tsc --noEmit`, `eslint .`, and `next build` all
pass cleanly with zero errors. `next build` was verified end-to-end in
this environment using a temporary font stub (this sandbox's network
egress doesn't reach `fonts.googleapis.com`); with the real
`next/font/google` config restored, the *only* remaining failure here is
that network fetch — confirmed by re-running the build and inspecting
that no other error resurfaced. On any environment with normal internet
access (local dev, GitHub Actions, Vercel), that fetch succeeds and the
build completes exactly as it did with the stub.

### New sections built

`Services` (interactive bento grid — a real layout bug was caught and
fixed here too: the featured tile's `lg:col-span-2 lg:row-span-2` classes
were on the inner `<Link>` instead of the actual grid item, so they had no
effect), `Process` (scroll-scrubbed vertical timeline), `About`, `Studio
Principles`, `FAQ` (accessible disclosure pattern, pure-CSS
`grid-template-rows` height animation — no JS height measurement to keep
in sync), and `Contact` (floating-label fields via the
`:placeholder-shown` CSS technique, a non-monetary project-scope selector
in place of a literal "budget range" per the site-wide no-pricing rule,
and a `lib/contact.ts` submission seam documented as the integration point
for a real backend).

A real bug caught mid-build: `Process`'s reduced-motion path returned
early *before* ever setting its content visible — the reveal animation
was what set `opacity: 1`, so skipping it entirely (correct for reduced
motion) would have left the section permanently invisible for those
users. Fixed by setting the final visible state directly in that branch,
matching the pattern already used correctly elsewhere (`ProjectCard`,
`CaseStudyGallery`).

`Services` and `Contact` gained an additive `headingLevel` prop (`'h1' |
'h2'`, default `'h2'`) so they can serve as a dedicated page's actual page
title when reused standalone (`/services`, `/contact`) without rendering
underneath a second, redundant page-hero heading. `About` got the same
treatment, with distinct copy for its `h1` state — a homepage `<Eyebrow>`
reading "About" immediately followed by a visible `<h2>` also reading
"About" would have been the kind of literal repetition the brief calls
out; the hidden-heading/visible-heading split avoids it either way.

Homepage (`app/page.tsx`) now composes all eight sections in order. The
`/services`, `/about`, and `/contact` routes render their primary section
plus one supporting section each (`Process`, `Studio Principles`, `FAQ`
respectively) rather than duplicating content across routes.
`app/(routes)/services/[slug]/page.tsx` — previously a stub with a latent
type bug (`getServiceBySlug` always returned `undefined`, so TypeScript
narrowed its truthy branch to `never`) — now renders real service data.

Footer gained `LocalTime` (the visitor's own local time — deliberately
not a fabricated studio-location time, since nothing else on the site
claims a physical HQ) and `BackToTop` (routed through the shared Lenis
instance when available, wrapped in the existing `Magnetic` primitive)
as two small client-component islands, keeping `Footer` itself a server
component rather than making the whole thing client-rendered for two
small interactive pieces. Footer also gained a fourth, data-driven
"Services" column (sourced from `data/services.ts`, not hand-duplicated).
