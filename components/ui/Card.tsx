import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardOwnProps {
  children: ReactNode;
  className?: string;
  /** 'raised' adds background + border; 'flat' is layout-only (for cards that carry their own imagery/background). */
  variant?: 'raised' | 'flat';
  interactive?: boolean;
}

type CardProps<T extends ElementType> = CardOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof CardOwnProps | 'as'>;

/**
 * Generic content container. Deliberately has no opinion about internal
 * layout (no built-in padding stack for title/body/footer) — future
 * page-specific cards (a project card, a service card) compose their own
 * internal structure inside this shell.
 */
export function Card<T extends ElementType = 'div'>({
  as,
  variant = 'raised',
  interactive = false,
  className,
  children,
  ...rest
}: CardProps<T>) {
  // TypeScript can't verify arbitrary spread props against a generic,
  // not-yet-resolved element type T at this call site (a known limitation
  // of the JSX `as`-prop polymorphism pattern — every unstyled-component
  // library that supports it hits the same wall). The cast is scoped to
  // this one variable; callers of this component still get full,
  // correctly-narrowed prop types from `ContainerProps<T>` above.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- see comment above
  const Component = (as ?? 'div') as any;

  return (
    <Component
      className={cn(
        'rounded-lg',
        variant === 'raised' && 'border border-border/10 bg-surface-elevated',
        interactive &&
          'transition-[border-color,transform] duration-base ease-standard hover:border-border-strong/25',
        className,
      )}
      {...(rest as ComponentPropsWithoutRef<T>)}
    >
      {children}
    </Component>
  );
}
