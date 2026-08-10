import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const sizeMap = {
  sm: { box: 'h-8 w-8', icon: 16 },
  md: { box: 'h-11 w-11', icon: 20 },
  lg: { box: 'h-14 w-14', icon: 24 },
} as const;

interface IconWrapperProps {
  icon: LucideIcon;
  size?: keyof typeof sizeMap;
  tone?: 'neutral' | 'gold';
  className?: string;
}

/**
 * Consistent circular/square icon treatment (service list icons, feature
 * bullets, social links). Takes the Lucide component itself as a prop
 * rather than children, so every usage is guaranteed to size and stroke
 * icons identically.
 */
export function IconWrapper({ icon: Icon, size = 'md', tone = 'neutral', className }: IconWrapperProps) {
  const { box, icon } = sizeMap[size];

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full border',
        box,
        tone === 'neutral' && 'border-border/15 text-text-secondary',
        tone === 'gold' && 'border-gold/25 text-gold',
        className,
      )}
    >
      <Icon size={icon} strokeWidth={1.5} />
    </span>
  );
}
