# three/materials/

Custom materials, one per file, named after the visual effect rather than
the scene that happens to use it first (`noiseGradientMaterial.ts`, not
`heroMaterial.ts`) — the goal is that a second scene can reuse a material
built for the first without a rename.

Convention: build custom shader materials with drei's `shaderMaterial()`
helper and register them via `extend()` so they're usable as native JSX
elements. Import GLSL source from `three/shaders/` rather than inlining
template strings — keeps the material file readable and the shader
syntax-highlightable in editors.

No materials exist yet — this directory is scaffolding for work that comes
after the foundation.
