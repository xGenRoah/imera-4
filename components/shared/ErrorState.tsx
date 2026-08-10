import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IconWrapper } from '@/components/ui/IconWrapper';
import { Heading, Text } from './Typography';
import { cn } from '@/lib/utils';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
  className?: string;
}

/**
 * Generic error boundary UI — consumed by app/error.tsx and any
 * component-level try/catch fallback. Copy is deliberately calm and
 * actionable rather than apologetic, matching the interface voice
 * described in the design system.
 */
export function ErrorState({
  title = 'Something went wrong',
  description = 'The page hit an unexpected error. Try again, or head back to the homepage.',
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div className={cn('flex flex-col items-center gap-6 py-32 text-center', className)}>
      <IconWrapper icon={AlertTriangle} size="lg" tone="gold" />
      <div className="flex flex-col gap-2">
        <Heading as="h2" size="h4">
          {title}
        </Heading>
        <Text size="base" className="max-w-md">
          {description}
        </Text>
      </div>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
