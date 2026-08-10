import type { LucideIcon } from 'lucide-react';
import { Inbox } from 'lucide-react';
import { IconWrapper } from '@/components/ui/IconWrapper';
import { Heading, Text } from './Typography';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * "Nothing here yet" state — an empty case-study filter result, an empty
 * future dashboard list. Treated as an invitation to act (per the design
 * system's writing guidance), not an apology.
 */
export function EmptyState({ icon: Icon = Inbox, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-6 py-32 text-center', className)}>
      <IconWrapper icon={Icon} size="lg" />
      <div className="flex flex-col gap-2">
        <Heading as="h3" size="h5">
          {title}
        </Heading>
        {description && (
          <Text size="base" className="max-w-md">
            {description}
          </Text>
        )}
      </div>
      {action}
    </div>
  );
}
