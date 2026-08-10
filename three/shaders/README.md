# three/shaders/

Raw `.vert` / `.frag` GLSL source files, imported as strings via the
`asset/source` webpack rule configured in `next.config.mjs`. Paired
vertex/fragment shaders for the same effect share a base name
(`grain.vert` / `grain.frag`).

Keep shaders focused — one visual effect per pair. Shared GLSL logic
(noise functions, easing) should live in its own file (e.g. `common/
noise.glsl`) and be concatenated into consuming shaders at build time
rather than duplicated.

No shaders exist yet — this directory is scaffolding for work that comes
after the foundation.
