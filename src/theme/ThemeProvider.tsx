import { createContext, type ReactNode, use, useEffect, useMemo, useState } from 'react';
import type { Theme, ThemeContextValue } from '../types.ts';

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const useTheme = (): ThemeContextValue => {
  const value = use(ThemeContext);
  if (!value) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return value;
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((current) => (current === 'light' ? 'dark' : 'light')),
    }),
    [theme],
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}
