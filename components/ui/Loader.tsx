import { cn } from '@/lib/utils';

interface LoaderProps {
  label?: string;
  className?: string;
}

/**
 * Minimal, brand-consistent loading indicator — a single rotating hairline
 * arc rather than a generic spinner graphic, matching the hairline motif
 * used throughout the design system (Divider, borders).
 */
export function Loader({ label = 'Loading', className }: LoaderProps) {
  return (
    <div role="status" aria-live="polite" className={cn('inline-flex items-center gap-3', className)}>
      <span className="h-5 w-5 animate-spin rounded-full border border-border/20 border-t-gold" />
      <span className="text-caption text-text-muted">{label}</span>
    </div>
  );
}
