import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const widthMap = {
  prose: 'max-w-prose',
  content: 'max-w-content',
  wide: 'max-w-wide',
  full: 'max-w-none',
} as const;

type ContainerWidth = keyof typeof widthMap;

interface ContainerOwnProps {
  width?: ContainerWidth;
  children: ReactNode;
  className?: string;
}

type ContainerProps<T extends ElementType> = ContainerOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof ContainerOwnProps | 'as'>;

/**
 * Horizontal-width + gutter primitive. Every section's content should sit
 * inside a `<Container>` rather than hand-rolling `mx-auto max-w-* px-*` —
 * that repetition is exactly what causes gutters to drift inconsistent
 * across a real codebase.
 */
export function Container<T extends ElementType = 'div'>({
  as,
  width = 'content',
  className,
  children,
  ...rest
}: ContainerProps<T>) {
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
      className={cn('mx-auto w-full px-6 md:px-10 xl:px-16', widthMap[width], className)}
      {...(rest as ComponentPropsWithoutRef<T>)}
    >
      {children}
    </Component>
  );
}
