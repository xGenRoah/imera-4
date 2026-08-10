import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merges class names with Tailwind-aware conflict resolution.
 *
 * `clsx` handles conditionals/arrays, `twMerge` resolves the "last
 * conflicting utility wins" problem (e.g. a consumer passing `p-8` to
 * override a component's default `p-4`). Every component in this codebase
 * that accepts a `className` prop should merge it through this function.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
