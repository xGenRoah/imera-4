'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Tracks cross-cutting navigation UI state: whether the mobile/full-screen
 * nav overlay is open, and the current route (used to close that overlay
 * automatically on navigation, and to drive active-link styling in
 * <Navigation>). Deliberately separate from ModalProvider — nav state has
 * its own open/close semantics (route-change auto-close) that a generic
 * modal shouldn't inherit.
 */
interface NavigationContextValue {
  isMenuOpen: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  toggleMenu: () => void;
  pathname: string;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Auto-close the overlay whenever the route changes.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const value = useMemo<NavigationContextValue>(
    () => ({
      isMenuOpen,
      openMenu: () => setIsMenuOpen(true),
      closeMenu: () => setIsMenuOpen(false),
      toggleMenu: () => setIsMenuOpen((open) => !open),
      pathname,
    }),
    [isMenuOpen, pathname],
  );

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>;
}

export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within a NavigationProvider');
  return context;
}
