import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GridProps {
  children: ReactNode;
  /** Column count at the `lg` breakpoint and up. Mobile always starts at 1 column. */
  columns?: 2 | 3 | 4 | 6 | 12;
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
}

const columnsMap: Record<NonNullable<GridProps['columns']>, string> = {
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  6: 'lg:grid-cols-6',
  12: 'lg:grid-cols-12',
};

const gapMap: Record<NonNullable<GridProps['gap']>, string> = {
  sm: 'gap-4',
  md: 'gap-6 lg:gap-8',
  lg: 'gap-8 lg:gap-12',
};

/**
 * The house grid primitive. A single responsive breakpoint (mobile → `lg`)
 * is deliberate — the design system doesn't define an intermediate tablet
 * layout for grids, keeping every grid-based composition predictable
 * instead of accumulating bespoke `md:grid-cols-*` overrides per section.
 */
export function Grid({ children, columns = 12, gap = 'md', className }: GridProps) {
  return <div className={cn('grid grid-cols-1', columnsMap[columns], gapMap[gap], className)}>{children}</div>;
}
