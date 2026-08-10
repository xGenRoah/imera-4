'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useNavigation } from '@/providers/NavigationProvider';
import { Magnetic } from '@/components/ui/Magnetic';
import type { NavLink as NavLinkType } from '@/types';

interface NavigationProps {
  links: NavLinkType[];
  /** 'inline' for the desktop header bar, 'overlay' for the full-screen mobile menu. */
  variant?: 'inline' | 'overlay';
  className?: string;
}

/**
 * Renders a set of nav links with active-route styling. Deliberately
 * presentation-only — it takes `links` as a prop rather than importing
 * `data/navigation.ts` itself, so it can render the primary nav, a footer
 * nav, or a future secondary nav with the same component.
 */
export function Navigation({ links, variant = 'inline', className }: NavigationProps) {
  const { pathname } = useNavigation();

  return (
    <nav
      className={cn(
        variant === 'inline' && 'flex items-center gap-8',
        variant === 'overlay' && 'flex flex-col gap-2',
        className,
      )}
      aria-label={variant === 'overlay' ? 'Mobile navigation' : 'Primary navigation'}
    >
      {links.map((link) => {
        const isActive = pathname === link.href;

        const linkElement = (
          <Link
            key={link.href}
            href={link.href as Route}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'group relative text-body-sm text-text-secondary transition-colors duration-fast ease-standard hover:text-text-primary',
              variant === 'overlay' && 'font-display text-h4 text-text-primary',
              isActive && variant === 'inline' && 'text-text-primary',
            )}
          >
            {link.label}
            {variant === 'inline' && (
              <span
                className={cn(
                  'absolute -bottom-1 left-0 h-px w-0 bg-gold transition-[width] duration-base ease-standard group-hover:w-full',
                  isActive && 'w-full',
                )}
                aria-hidden="true"
              />
            )}
          </Link>
        );

        if (variant === 'inline') {
          return (
            <Magnetic key={link.href} strength={0.4}>
              {linkElement}
            </Magnetic>
          );
        }

        return linkElement;
      })}
    </nav>
  );
}
