import type { ButtonHTMLAttributes, ReactNode, AnchorHTMLAttributes } from 'react';
import type { Route } from 'next';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const baseStyles =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap text-body-sm font-medium transition-all duration-fast ease-standard disabled:pointer-events-none disabled:opacity-40';

const variantStyles = {
  primary: 'bg-gold text-text-inverse hover:bg-gold/90 rounded-md',
  secondary: 'bg-surface-elevated text-text-primary border border-border/15 hover:border-border-strong/30 rounded-md',
  ghost: 'text-text-primary hover:text-gold rounded-md',
  outline: 'border border-border-strong/20 text-text-primary hover:border-gold/50 hover:text-gold rounded-md',
} as const;

const sizeStyles = {
  sm: 'h-9 px-4',
  md: 'h-11 px-6',
  lg: 'h-14 px-8 text-body',
} as const;

type ButtonVariant = keyof typeof variantStyles;
type ButtonSize = keyof typeof sizeStyles;

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * The single interactive-button primitive for the whole site. Renders a
 * Next.js `<Link>` when `href` is passed, a native `<button>` otherwise —
 * consumers never need to choose between a "Button" and "LinkButton"
 * component, which is how most codebases end up with two divergent button
 * styles by accident.
 */
export function Button({ variant = 'primary', size = 'md', className, children, ...rest }: ButtonProps) {
  const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as ButtonAsLink;
    return (
      <Link href={href as Route} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonAsButton)}>
      {children}
    </button>
  );
}
