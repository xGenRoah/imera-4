import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

/**
 * Shared abstract cover treatment — see the note in `data/projects.ts`:
 * real photography hasn't been shot yet, so both `ProjectCard` (grid) and
 * the case-study hero/gallery use this same deterministic, category-keyed
 * gradient + linework instead of duplicating the mapping in two places.
 * Swapping in real photography later means this component starts
 * rendering `next/image` from `project.coverImage` — every call site stays
 * the same.
 */
export const CATEGORY_GRADIENT: Record<string, string> = {
  Ecommerce: 'from-[#1c1812] via-[#100e0b] to-background',
  'Web Application': 'from-[#111519] via-[#0c0e10] to-background',
  'AI Agent': 'from-[#161219] via-[#0d0b10] to-background',
  'Brand & Web': 'from-[#181511] via-[#0f0d0b] to-background',
};

interface ProjectVisualProps extends React.HTMLAttributes<HTMLDivElement> {
  category: string;
  /** Varies the linework pattern deterministically so repeated visuals (a gallery) don't look identical. */
  index?: number;
}

export const ProjectVisual = forwardRef<HTMLDivElement, ProjectVisualProps>(function ProjectVisual(
  { category, index = 0, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        'relative overflow-hidden rounded-lg border border-border/10 bg-gradient-to-br',
        CATEGORY_GRADIENT[category] ?? 'from-surface-elevated to-background',
        className,
      )}
      {...rest}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 400 250"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {Array.from({ length: 8 }).map((_, lineIndex) => (
          <line
            key={lineIndex}
            x1={0}
            y1={lineIndex * 32 - index * 6}
            x2={400}
            y2={lineIndex * 32 + 60 - index * 6}
            stroke="white"
            strokeWidth={1}
          />
        ))}
      </svg>
      {children}
    </div>
  );
});
