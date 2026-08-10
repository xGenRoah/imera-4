'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/shared/Typography';
import { Canvas } from '@/three/components/Canvas';
import { routes } from '@/constants/routes';
import { gsap } from '@/animations/gsap';
import { createTimeline, splitWords } from '@/animations/helpers';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useInView } from '@/hooks/useInView';
import { useIdleMount } from '@/hooks/useIdleMount';

/**
 * The R3F scene is loaded via `next/dynamic({ ssr: false })` — Three.js has
 * no server-side representation and shouldn't be part of the initial page
 * bundle. This is also why `Hero.tsx` itself is a Client Component: `ssr:
 * false` is only valid from inside one.
 */
const HeroScene = dynamic(() => import('@/three/scenes/HeroScene').then((mod) => mod.HeroScene), {
  ssr: false,
});

/**
 * A static, layout-matched silhouette shown before the scene mounts and on
 * unsupported/reduced-motion devices — sized identically to the canvas so
 * nothing shifts when the real scene mounts or is skipped entirely.
 */
function SceneFallback() {
  return (
    <div className="relative aspect-square w-full max-w-xs sm:max-w-sm lg:max-w-lg">
      <div className="absolute inset-[18%] rounded-full bg-gradient-to-br from-surface-elevated to-background" />
      <div className="absolute inset-0 rounded-full border border-border/10" />
      <div className="absolute inset-[8%] rounded-full border border-border/[0.06]" />
    </div>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // The scene only needs to exist once the browser has a spare moment —
  // holding it back keeps first paint (headline, copy, CTAs) entirely
  // free of Three.js's parse/compile cost.
  const shouldMountScene = useIdleMount();

  // Pauses the render loop (not the WebGL context — see Canvas's `paused`
  // prop) once the hero has scrolled well out of view, so an always-on
  // rotation loop doesn't keep costing GPU time for a scene nobody can see.
  const { ref: sceneWrapperRef, isInView: isSceneInView } = useInView<HTMLDivElement>({
    rootMargin: '200px 0px',
  });

  useEffect(() => {
    const element = headlineRef.current;
    if (!element) return;

    if (prefersReducedMotion) {
      element.style.opacity = '1';
      return;
    }

    const { words, revert } = splitWords(element);
    gsap.set(words, { yPercent: 110, opacity: 0 });
    gsap.set(element, { opacity: 1 });

    const timeline = createTimeline({ delay: 0.2 });
    timeline.to(words, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.06,
    });

    return () => {
      timeline.kill();
      revert();
    };
  }, [prefersReducedMotion]);

  // Hero → Work continuity: as the section scrolls past the viewport top,
  // its content eases back slightly rather than cutting hard into the next
  // section. Deliberately subtle — a few percent of scale/opacity, not a
  // parallax set piece — so it reads as one continuous surface rather than
  // a page boundary.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(section, {
        opacity: 0.35,
        scale: 0.97,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={sectionRef} className="relative flex min-h-svh items-center overflow-hidden pt-20">
      <Container width="wide" className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="relative z-content">
          <Eyebrow>AI-Powered Web Design &amp; Engineering</Eyebrow>

          <h1
            ref={headlineRef}
            className="mt-6 font-display text-h1 leading-[1.02] tracking-tight text-text-primary opacity-0"
          >
            Flagship digital experiences, engineered with intention.
          </h1>

          <p className="mt-8 max-w-md text-body-lg text-text-secondary">
            IMERA designs and builds websites, applications, and AI-driven
            products for brands that can&rsquo;t look ordinary.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href={routes.work} variant="primary" size="lg">
              View work
            </Button>
            <Button href={routes.contact} variant="outline" size="lg">
              Start a project
            </Button>
          </div>
        </div>

        {/* Right column is a dedicated grid cell, not an absolutely
            positioned overlay — this is what guarantees the scene can
            never overlap the headline/copy column, on any viewport. */}
        <div
          ref={sceneWrapperRef}
          className="relative mx-auto flex aspect-square w-full max-w-xs items-center justify-center sm:max-w-sm lg:mx-0 lg:ml-auto lg:max-w-lg"
        >
          {shouldMountScene ? (
            <Canvas fallback={<SceneFallback />} className="h-full w-full" paused={!isSceneInView}>
              <HeroScene />
            </Canvas>
          ) : (
            <SceneFallback />
          )}
        </div>
      </Container>
    </section>
  );
}
