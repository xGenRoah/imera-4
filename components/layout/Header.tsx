'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from './Container';
import { Navigation } from './Navigation';
import { Magnetic } from '@/components/ui/Magnetic';
import { primaryNav } from '@/data/navigation';
import { routes } from '@/constants/routes';
import { siteConfig } from '@/config/site';
import { useNavigation } from '@/providers/NavigationProvider';
import { cn } from '@/lib/utils';

/**
 * Fixed site header. Two concerns live here and nowhere else:
 *  1. Scroll-aware chrome — transparent over the hero, solid once the page
 *     scrolls, tracked via a plain scroll listener (not Lenis) so it stays
 *     correct even when Lenis is disabled for reduced-motion users.
 *  2. Mobile menu trigger — the overlay panel itself is composed here from
 *     <Navigation variant="overlay">, but its open/close state is owned by
 *     NavigationProvider so other components (e.g. a future in-page CTA)
 *     can also trigger it.
 */
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isMenuOpen, toggleMenu, closeMenu } = useNavigation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-header transition-colors duration-base ease-standard',
        isScrolled ? 'bg-background/80 backdrop-blur-glass' : 'bg-transparent',
        'border-b',
        isScrolled ? 'border-border/10' : 'border-transparent',
      )}
    >
      <Container width="wide" className="flex h-20 items-center justify-between">
        <Magnetic strength={0.25}>
          <Link
            href={routes.home}
            onClick={closeMenu}
            className="font-display text-h6 tracking-tight text-text-primary"
          >
            {siteConfig.name}
          </Link>
        </Magnetic>

        <Navigation links={primaryNav} variant="inline" className="hidden md:flex" />

        <button
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="flex items-center justify-center text-text-primary md:hidden"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      <div
        id="mobile-navigation"
        className={cn(
          'fixed inset-x-0 top-20 z-overlay flex h-[calc(100svh-5rem)] flex-col justify-center bg-background transition-[opacity,visibility] duration-base ease-standard md:hidden',
          isMenuOpen ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <Container>
          <Navigation links={primaryNav} variant="overlay" />
        </Container>
      </div>
    </header>
  );
}
