import type { ElementType, ComponentPropsWithoutRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

const spacingMap = {
  sm: 'py-16 lg:py-24',
  md: 'py-24 lg:py-36',
  lg: 'py-32 lg:py-48',
  none: '',
} as const;

type SectionSpacing = keyof typeof spacingMap;

interface SectionOwnProps {
  spacing?: SectionSpacing;
  children: ReactNode;
  className?: string;
}

type SectionProps<T extends ElementType> = SectionOwnProps & {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, keyof SectionOwnProps | 'as'>;

/**
 * Vertical rhythm primitive — wraps every top-level page section. Renders a
 * semantic `<section>` by default (good for landmark navigation with a
 * screen reader) but accepts `as` for cases that need `<header>`, `<div>`,
 * etc. Spacing is a token choice (`sm` / `md` / `lg`), never a raw
 * `py-[…]` value, so the vertical rhythm of the whole page stays coherent
 * as sections are added by future work.
 */
export function Section<T extends ElementType = 'section'>({
  as,
  spacing = 'md',
  className,
  children,
  ...rest
}: SectionProps<T>) {
  // TypeScript can't verify arbitrary spread props against a generic,
  // not-yet-resolved element type T at this call site (a known limitation
  // of the JSX `as`-prop polymorphism pattern — every unstyled-component
  // library that supports it hits the same wall). The cast is scoped to
  // this one variable; callers of this component still get full,
  // correctly-narrowed prop types from `ContainerProps<T>` above.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- see comment above
  const Component = (as ?? 'section') as any;

  return (
    <Component className={cn(spacingMap[spacing], className)} {...(rest as ComponentPropsWithoutRef<T>)}>
      {children}
    </Component>
  );
}
