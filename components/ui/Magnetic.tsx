'use client';

import { cloneElement, isValidElement, type ReactElement } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';

interface MagneticProps {
  children: ReactElement<{ ref?: React.Ref<HTMLElement> }>;
  strength?: number;
}

/**
 * Wraps a single interactive child (a link, a button) and attaches the
 * magnetic pointer-follow effect via `useMagnetic`. Takes the child as a
 * real element (not a render prop) so it can attach its ref directly,
 * keeping the wrapped component's own markup/props untouched — wrap a
 * `<Link>` and it's still exactly that `<Link>`, just magnetic.
 */
export function Magnetic({ children, strength = 0.35 }: MagneticProps) {
  const ref = useMagnetic<HTMLElement>(strength);

  if (!isValidElement(children)) return children;

  return cloneElement(children, { ref });
}
