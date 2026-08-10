import { cn } from '@/lib/utils';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  tone?: 'default' | 'strong';
  className?: string;
}

/** Hairline rule. The editorial design language leans on these instead of shadows/cards to separate content. */
export function Divider({ orientation = 'horizontal', tone = 'default', className }: DividerProps) {
  return (
    <hr
      className={cn(
        'border-0',
        tone === 'default' ? 'bg-border/10' : 'bg-border-strong/20',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
    />
  );
}
