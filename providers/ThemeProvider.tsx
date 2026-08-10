'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * The brand is single-theme (dark) by design — there is no light mode in
 * scope. This provider exists anyway so that decision is *centralized and
 * reversible*: every consumer reads `theme` from context rather than
 * assuming dark mode, so introducing a light theme later is a change to
 * this one file plus a toggle, not a find-and-replace across the app.
 */

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={value}>
      <div data-theme={theme}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
