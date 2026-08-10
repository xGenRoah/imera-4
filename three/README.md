# three/

Everything WebGL-related lives here, organized by *role* rather than by
scene, so materials and shaders can be shared across multiple scenes
instead of being copy-pasted per-feature.

| Folder         | Contains                                                              |
| -------------- | ---------------------------------------------------------------------|
| `components/`  | Framework-level R3F wrappers (`Canvas.tsx`) — plumbing, not visuals.  |
| `scenes/`      | Top-level scene compositions (e.g. `HeroScene`) built from materials, geometry, and shaders below. One file per scene. |
| `materials/`   | Reusable `shaderMaterial` / `MeshStandardMaterial` extensions, decoupled from any one scene. |
| `shaders/`     | Raw GLSL source (`.vert` / `.frag`), imported as strings via the webpack `asset/source` rule in `next.config.mjs`. |
| `utils/`       | Non-visual helpers: device capability detection, math/easing helpers for animation loops, disposal utilities. |

## Conventions

- **Scenes are lazy-loaded.** A scene is always imported via `next/dynamic`
  with `{ ssr: false }` at its call site, never imported eagerly into a
  page — Three.js/R3F have no server-side representation and pull in a
  meaningful JS payload.
- **Dispose what you allocate.** Any geometry/material/texture created
  outside JSX (e.g. in a `useMemo` or ref callback) must be disposed in a
  cleanup function. R3F disposes JSX-declared objects automatically when
  unmounted, but manually-constructed ones are the component's
  responsibility.
- **One shader pair per effect.** Name `.vert`/`.frag` files after the
  effect they implement (e.g. `grain.frag`, not `shader3.frag`), and keep
  them beside the `materials/` file that consumes them conceptually (the
  material file imports the shader source, not the other way around).
- **Every scene respects the device-tier gate.** Read `getDeviceCapabilities()`
  from `three/utils/performance.ts` and scale particle counts /
  postprocessing passes accordingly — never assume high-tier hardware.
