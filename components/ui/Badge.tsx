import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

const toneStyles = {
  neutral: 'bg-surface-elevated text-text-secondary border-border/15',
  gold: 'bg-gold/10 text-gold border-gold/25',
  success: 'bg-success/10 text-success border-success/25',
  warning: 'bg-warning/10 text-warning border-warning/25',
  error: 'bg-error/10 text-error border-error/25',
} as const;

interface BadgeProps {
  children: ReactNode;
  tone?: keyof typeof toneStyles;
  className?: string;
}

/** Status/label pill. Use for things with state (Available, In Progress) — for taxonomy, use <Tag>. */
export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-caption font-medium',
        toneStyles[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
