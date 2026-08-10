# three/scenes/

One file per top-level composed scene (e.g. `HeroScene.tsx`,
`CaseStudyBackgroundScene.tsx`). A scene:

- Is the *only* layer allowed to import from `@/three/components/Canvas`.
- Composes `materials/` + `shaders/` + drei helpers into a finished visual.
- Owns its own lighting and camera behavior (the shared `<Canvas>` sets only
  sane defaults — a scene is free to override camera position via drei's
  `<PerspectiveCamera makeDefault>` if it needs to).
- Reads `three/utils/performance.ts` to scale its own complexity (particle
  count, geometry detail, whether postprocessing runs at all) rather than
  assuming a fixed quality level.

No scene files exist yet — this directory is scaffolding for work that
comes after the foundation.
