import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TagProps {
  children: ReactNode;
  className?: string;
}

/**
 * Taxonomy label — project category, service type, filter chip. Visually
 * quieter than <Badge>, which is reserved for stateful/semantic signal.
 */
export function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border border-border/15 px-2.5 py-1 text-caption uppercase tracking-[0.08em] text-text-muted',
        className,
      )}
    >
      {children}
    </span>
  );
}
