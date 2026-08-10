import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Typography primitives. `<Heading>` and `<Text>` decouple *semantic level*
 * (h1–h6, which matters for accessibility/document outline) from *visual
 * size* (which is a design decision) — a section can render an `<h2>` sized
 * like the `display` scale, or an `<h4>` for something visually smaller,
 * without those two concerns fighting each other.
 */

const headingSizeMap = {
  display: 'text-display',
  h1: 'text-h1',
  h2: 'text-h2',
  h3: 'text-h3',
  h4: 'text-h4',
  h5: 'text-h5',
  h6: 'text-h6',
} as const;

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type HeadingSize = keyof typeof headingSizeMap;

interface HeadingProps {
  as: HeadingLevel;
  size?: HeadingSize;
  className?: string;
  children: ReactNode;
}

export function Heading({ as: Component, size, className, children }: HeadingProps) {
  return <Component className={cn(headingSizeMap[size ?? Component], className)}>{children}</Component>;
}

const textSizeMap = {
  lg: 'text-body-lg',
  base: 'text-body',
  sm: 'text-body-sm',
  caption: 'text-caption',
} as const;

const textToneMap = {
  primary: 'text-text-primary',
  secondary: 'text-text-secondary',
  muted: 'text-text-muted',
} as const;

interface TextOwnProps {
  size?: keyof typeof textSizeMap;
  tone?: keyof typeof textToneMap;
  className?: string;
  children: ReactNode;
}

type TextProps<T extends ElementType> = TextOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof TextOwnProps | 'as'>;

export function Text<T extends ElementType = 'p'>({
  as,
  size = 'base',
  tone = 'secondary',
  className,
  children,
  ...rest
}: TextProps<T>) {
  // TypeScript can't verify arbitrary spread props against a generic,
  // not-yet-resolved element type T at this call site (a known limitation
  // of the JSX `as`-prop polymorphism pattern — every unstyled-component
  // library that supports it hits the same wall). The cast is scoped to
  // this one variable; callers of this component still get full,
  // correctly-narrowed prop types from `ContainerProps<T>` above.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- see comment above
  const Component = (as ?? 'p') as any;

  return (
    <Component className={cn(textSizeMap[size], textToneMap[tone], className)} {...(rest as ComponentPropsWithoutRef<T>)}>
      {children}
    </Component>
  );
}

/** Small uppercase label used above headings to add editorial context (a section kicker). */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('text-caption font-medium uppercase tracking-[0.16em] text-gold', className)}>
      {children}
    </span>
  );
}
