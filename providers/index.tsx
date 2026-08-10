import type { ReactNode } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { LenisProvider } from './LenisProvider';
import { NavigationProvider } from './NavigationProvider';
import { ModalProvider } from './ModalProvider';

/**
 * Composition root for every app-wide context provider. `app/layout.tsx`
 * renders exactly one of these — new global state (e.g. a future
 * CartProvider, ProjectDrawerProvider) gets added here and nowhere else,
 * so the provider nesting order stays visible in one place instead of
 * accreting inside layout.tsx over time.
 *
 * Order matters: Theme wraps everything (affects rendering), Lenis needs to
 * exist before anything that reads scroll position, Navigation/Modal are
 * leaf-level UI state and can nest innermost.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <LenisProvider>
        <NavigationProvider>
          <ModalProvider>{children}</ModalProvider>
        </NavigationProvider>
      </LenisProvider>
    </ThemeProvider>
  );
}
