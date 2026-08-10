'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/animations/gsap';
import { easing } from '@/constants/design-tokens';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ProjectVisual } from './ProjectVisual';
import type { MediaAsset } from '@/types';

interface CaseStudyGalleryProps {
  category: string;
  gallery: MediaAsset[];
}

/**
 * Case-study image gallery. Each item animates in independently as it
 * enters the viewport, staggered by DOM order rather than all at once, so
 * scrolling through a case study reads as a continuous reveal rather than
 * a single batch pop-in.
 */
export function CaseStudyGallery({ category, gallery }: CaseStudyGalleryProps) {
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      itemRefs.current.forEach((el) => el && (el.style.opacity = '1'));
      return;
    }

    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const direction = index % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          el,
          { opacity: 0, y: 56, x: direction * 20, scale: 0.98, rotate: direction * 0.5 },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            rotate: 0,
            duration: 1,
            ease: easing.signature.join(','),
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        );
      });
    });

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {gallery.map((asset, index) => (
        <ProjectVisual
          key={asset.src}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          category={category}
          index={index + 2}
          role="img"
          aria-label={asset.alt}
          className={`aspect-[4/3] opacity-0 ${index === 0 ? 'md:col-span-2 md:aspect-[16/8]' : ''}`}
        />
      ))}
    </div>
  );
}
