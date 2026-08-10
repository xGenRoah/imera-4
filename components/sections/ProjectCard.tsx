'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Tag } from '@/components/ui/Tag';
import { routes } from '@/constants/routes';
import { ProjectVisual } from './ProjectVisual';
import type { ProjectSummary } from '@/types';

interface ProjectCardProps {
  project: ProjectSummary;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Scroll-triggered entrance — each card fades and lifts into place as it
  // crosses into the viewport. Alternates a small horizontal offset and
  // tilt by index so a run of cards doesn't read as one animation
  // mechanically repeated — while duration/easing stay identical, keeping
  // it recognizably the same motion language.
  useEffect(() => {
    const el = linkRef.current;
    if (!el || prefersReducedMotion) {
      if (el) el.style.opacity = '1';
      return;
    }

    const direction = index % 2 === 0 ? -1 : 1;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 48, x: direction * 16, rotate: direction * 0.6 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          rotate: 0,
          duration: 0.9,
          ease: easing.signature.join(','),
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        },
      );
    });

    return () => ctx.revert();
  }, [prefersReducedMotion, index]);

  // 3D tilt + magnified zoom on the visual, tracked from the full card
  // bounds so the effect feels attached to the whole card, not just the
  // image region. Kept deliberately subtle — a few degrees, not a
  // showpiece tilt — plus a light press-down on pointerdown for tactile
  // click feedback.
  useEffect(() => {
    const card = linkRef.current;
    const visual = visualRef.current;
    if (!card || !visual || prefersReducedMotion) return;

    const rotateX = gsap.quickTo(visual, 'rotateX', { duration: 0.6, ease: 'power3.out' });
    const rotateY = gsap.quickTo(visual, 'rotateY', { duration: 0.6, ease: 'power3.out' });
    const scale = gsap.quickTo(visual, 'scale', { duration: 0.4, ease: 'power3.out' });

    let isPressed = false;

    const handleMove = (event: PointerEvent) => {
      const bounds = card.getBoundingClientRect();
      const px = (event.clientX - bounds.left) / bounds.width - 0.5;
      const py = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateY(px * 6);
      rotateX(-py * 6);
      if (!isPressed) scale(1.015);
    };

    const handleLeave = () => {
      isPressed = false;
      rotateX(0);
      rotateY(0);
      scale(1);
    };

    const handleDown = () => {
      isPressed = true;
      scale(0.985);
    };

    const handleUp = () => {
      isPressed = false;
      scale(1.015);
    };

    card.addEventListener('pointermove', handleMove);
    card.addEventListener('pointerleave', handleLeave);
    card.addEventListener('pointerdown', handleDown);
    card.addEventListener('pointerup', handleUp);

    return () => {
      card.removeEventListener('pointermove', handleMove);
      card.removeEventListener('pointerleave', handleLeave);
      card.removeEventListener('pointerdown', handleDown);
      card.removeEventListener('pointerup', handleUp);
    };
  }, [prefersReducedMotion]);

  return (
    <Link
      ref={linkRef}
      href={routes.project(project.slug)}
      className="group relative block cursor-pointer opacity-0 [perspective:1200px]"
    >
      <ProjectVisual
        ref={visualRef}
        category={project.category}
        index={index}
        className="group aspect-[16/10] w-full [transform-style:preserve-3d] will-change-transform"
      >
        <span className="absolute left-6 top-6 font-mono text-caption text-text-muted">
          {String(index + 1).padStart(2, '0')}
        </span>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-base ease-standard group-hover:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full border border-border-strong/20 bg-background/60 px-5 py-2 text-caption font-medium uppercase tracking-[0.12em] text-text-primary backdrop-blur-glass">
            View case study
            <ArrowUpRight size={14} />
          </span>
        </div>
      </ProjectVisual>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <h3 className="font-display text-h4 text-text-primary transition-colors duration-fast ease-standard group-hover:text-gold">
            {project.title}
          </h3>
          <p className="mt-2 text-body-sm text-text-secondary">{project.excerpt}</p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <Tag>{project.category}</Tag>
          <span className="text-caption text-text-muted">{project.year}</span>
        </div>
      </div>
    </Link>
  );
}
