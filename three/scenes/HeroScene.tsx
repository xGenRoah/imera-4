'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from '@/animations/gsap';
import { getDeviceCapabilities } from '@/three/utils/performance';

/**
 * The hero centerpiece: a matte obsidian sphere orbited by independently
 * rotating gold and silver rings. Every material choice here is deliberate
 * restraint: no emissive glow, no bloom pass, no saturated color.
 * Reflections come entirely from a small procedural `Lightformer` rig
 * (soft rectangular "studio panels" baked into an environment map), not
 * from an external HDRI fetch — self-contained, no network dependency, and
 * every highlight's brightness stays explicit and tunable right here.
 *
 * Camera is scene-owned via `<PerspectiveCamera makeDefault>` rather than
 * the shared `<Canvas>` wrapper's default — see three/scenes/README.md.
 * Framing is deliberately conservative (rings sized and the group scaled
 * to sit well inside the frustum with margin) so no ring edge clips at any
 * point in its rotation cycle.
 */

const RING_TONES = {
  gold: '#D4AF37',
  silver: '#C0C0C0',
} as const;

interface RingConfig {
  radius: number;
  tube: number;
  tilt: [number, number, number];
  speed: number;
  tone: keyof typeof RING_TONES;
}

// Radii kept inside the camera frustum with margin (see comment above) and
// speeds tuned down from the first pass — restrained, not idle, but never
// fast enough to pull focus from the headline.
const RING_CONFIGS: RingConfig[] = [
  { radius: 2.1, tube: 0.013, tilt: [1.15, 0.3, 0], speed: 0.032, tone: 'gold' },
  { radius: 2.48, tube: 0.009, tilt: [1.4, -0.4, 0.3], speed: -0.021, tone: 'silver' },
  { radius: 2.82, tube: 0.011, tilt: [1.0, 0.7, -0.2], speed: 0.015, tone: 'gold' },
  { radius: 3.12, tube: 0.007, tilt: [1.6, -0.15, 0.5], speed: -0.012, tone: 'silver' },
];

function ObsidianSphere({ segments }: { segments: number }) {
  return (
    <mesh>
      <sphereGeometry args={[1.4, segments, segments]} />
      <meshPhysicalMaterial
        color="#121212"
        roughness={0.58}
        metalness={0.2}
        clearcoat={0.12}
        clearcoatRoughness={0.55}
        envMapIntensity={0.5}
      />
    </mesh>
  );
}

function OrbitalRings({ segments }: { segments: number }) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  /** Per-ring extra angular velocity, animated by GSAP on tap/click — see the effect below. */
  const impulses = useRef(RING_CONFIGS.map(() => ({ value: 0 })));
  const { gl } = useThree();

  useFrame((_, delta) => {
    RING_CONFIGS.forEach((config, index) => {
      const mesh = meshRefs.current[index];
      const impulse = impulses.current[index];
      if (!mesh || !impulse) return;
      mesh.rotation.z += (config.speed + impulse.value) * delta;
    });
  });

  // Touch/tap ripple: a staggered angular impulse propagating outward
  // through the rings, decaying back to resting speed. Attached via
  // useEffect (not useMemo — a prior pass here used useMemo purely for its
  // cleanup return, which React never calls; that listener leaked on every
  // remount).
  useEffect(() => {
    const canvas = gl.domElement;

    const triggerRipple = () => {
      RING_CONFIGS.forEach((_, index) => {
        const impulse = impulses.current[index];
        if (!impulse) return;
        gsap.fromTo(impulse, { value: 4 }, { value: 0, duration: 1.3, ease: 'power3.out', delay: index * 0.06 });
      });
    };

    canvas.addEventListener('pointerdown', triggerRipple);
    return () => canvas.removeEventListener('pointerdown', triggerRipple);
  }, [gl]);

  return (
    <>
      {RING_CONFIGS.map((config, index) => (
        <mesh
          key={`${config.tone}-${config.radius}`}
          ref={(el) => {
            meshRefs.current[index] = el;
          }}
          rotation={config.tilt}
        >
          <torusGeometry args={[config.radius, config.tube, 16, segments * 2]} />
          <meshStandardMaterial color={RING_TONES[config.tone]} metalness={1} roughness={0.32} />
        </mesh>
      ))}
    </>
  );
}

/**
 * Wraps the sphere + rings in a group that eases toward the pointer —
 * gentle parallax on desktop, inert (no hover source) on touch, where the
 * tap-ripple in `OrbitalRings` provides the interactive feedback instead.
 */
function InteractiveGroup({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    target.current.x = state.pointer.x * 0.22;
    target.current.y = state.pointer.y * 0.12;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, target.current.x, 0.04);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -target.current.y, 0.04);
  });

  // Scaled slightly under 1 so the outermost ring keeps margin from the
  // frustum edge at every point in its rotation, rather than only at rest.
  return (
    <group ref={groupRef} scale={0.92}>
      {children}
    </group>
  );
}

export function HeroScene() {
  const capabilities = useMemo(() => getDeviceCapabilities(), []);
  const segments = capabilities.tier === 'high' ? 64 : capabilities.tier === 'medium' ? 40 : 22;
  // The Lightformer-baked environment map is the single most expensive part
  // of this scene to compute (an offscreen render pass at mount). Skip it
  // on low-tier devices and fall back to the direct lights alone — the
  // material still reads as matte metal, just without the soft studio
  // reflection on top.
  const useEnvironment = capabilities.tier !== 'low';

  return (
    <>
      <PerspectiveCamera makeDefault fov={42} near={0.1} far={100} position={[0, 0, 9]} />

      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={0.65} />
      <directionalLight position={[-3, -2, -2]} intensity={0.12} color="#D4AF37" />

      {useEnvironment && (
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={1.4} color="#ffffff" position={[0, 4, 4]} scale={[6, 2, 1]} />
          <Lightformer form="rect" intensity={0.45} color="#e8e8e8" position={[-4, -1.5, 3]} scale={[4, 3, 1]} />
          <Lightformer form="ring" intensity={0.25} color="#D4AF37" position={[0, 0, -6]} scale={9} />
        </Environment>
      )}

      <InteractiveGroup>
        <ObsidianSphere segments={segments} />
        <OrbitalRings segments={segments} />
      </InteractiveGroup>
    </>
  );
}
