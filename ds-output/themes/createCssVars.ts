import type { ThemeConfig } from '../tokens/types';

function spaceKey(k: string) {
  return k.replace('.', '_');
}

/** Generates CSS custom properties from a ThemeConfig for injection via ThemeProvider */
export function createCssVars(theme: ThemeConfig, scheme: 'light' | 'dark'): Record<string, string> {
  const vars: Record<string, string> = {
    '--defaultFont-sans': '"Coinbase Sans", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    '--defaultFont-mono': '"Coinbase Mono", "SF Mono", "Roboto Mono", ui-monospace, monospace',
  };

  const spectrum = scheme === 'light' ? theme.lightSpectrum : theme.darkSpectrum;
  const colors = scheme === 'light' ? theme.lightColor : theme.darkColor;

  for (const [k, v] of Object.entries(spectrum)) {
    vars[`--${scheme}-${k}`] = v;
    vars[`--${k}`] = v;
  }

  for (const [k, v] of Object.entries(colors)) {
    if (v) vars[`--color-${k}`] = v;
  }

  for (const [k, v] of Object.entries(theme.space)) {
    vars[`--space-${spaceKey(k)}`] = `${v}px`;
  }

  for (const [k, v] of Object.entries(theme.borderWidth)) {
    vars[`--borderWidth-${k}`] = `${v}px`;
  }

  for (const [k, v] of Object.entries(theme.borderRadius)) {
    vars[`--borderRadius-${k}`] = `${v}px`;
  }

  for (const [k, v] of Object.entries(theme.fontSize)) {
    vars[`--fontSize-${k}`] = v;
    vars[`--fontWeight-${k}`] = String(theme.fontWeight[k as keyof typeof theme.fontWeight]);
    vars[`--lineHeight-${k}`] = theme.lineHeight[k as keyof typeof theme.lineHeight];
    vars[`--fontFamily-${k}`] = theme.fontFamily[k as keyof typeof theme.fontFamily];
  }

  for (const [k, v] of Object.entries(theme.shadow)) {
    vars[`--shadow-${k}`] = v;
  }

  for (const [k, v] of Object.entries(theme.iconSize)) {
    vars[`--iconSize-${k}`] = `${v}px`;
  }

  return vars;
}
