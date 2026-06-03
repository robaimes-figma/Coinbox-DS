import React, { createContext, useContext, useMemo } from 'react';
import type { ColorScheme, Theme, ThemeConfig } from '../tokens/types';
import { createCssVars } from './createCssVars';
import { resolveTheme } from './createTheme';

interface ThemeContextValue {
  theme: Theme;
  setColorScheme?: (scheme: ColorScheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  theme: ThemeConfig;
  activeColorScheme?: ColorScheme;
  children: React.ReactNode;
  className?: string;
}

export function ThemeProvider({
  theme,
  activeColorScheme = 'light',
  children,
  className,
}: ThemeProviderProps) {
  const resolved = useMemo(() => resolveTheme(theme, activeColorScheme), [theme, activeColorScheme]);
  const cssVars = useMemo(() => createCssVars(theme, activeColorScheme), [theme, activeColorScheme]);

  return (
    <ThemeContext.Provider value={{ theme: resolved }}>
      <div
        className={`coinbox-theme coinbox-${theme.id} coinbox-${activeColorScheme}${className ? ` ${className}` : ''}`}
        style={cssVars as React.CSSProperties}
        data-color-scheme={activeColorScheme}
        data-product-theme={theme.productTheme ?? 'default'}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): Theme {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx.theme;
}
