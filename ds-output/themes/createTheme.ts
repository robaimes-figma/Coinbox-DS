import { tokens } from '../tokens/tokens';
import type { ColorPalette, ColorScheme, ProductTheme, Theme, ThemeConfig } from '../tokens/types';

function resolveColors(product: ProductTheme, scheme: ColorScheme): ColorPalette {
  if (product === 'crypto') return tokens.productThemes.crypto[scheme];
  if (product === 'stocks') return tokens.productThemes.stocks[scheme];
  return tokens.colors[scheme];
}

export function createThemeConfig(product: ProductTheme = 'default'): ThemeConfig {
  const id = product === 'default' ? 'coinbox-default' : `coinbox-${product}`;
  const lightColor = resolveColors(product, 'light') as ThemeConfig['lightColor'];
  const darkColor = resolveColors(product, 'dark') as ThemeConfig['darkColor'];

  return {
    id,
    productTheme: product,
    lightSpectrum: tokens.spectrum.light,
    darkSpectrum: tokens.spectrum.dark,
    lightColor,
    darkColor,
    space: tokens.spacing,
    borderWidth: tokens.borderWidth,
    borderRadius: tokens.borderRadius,
    iconSize: tokens.iconSize,
    avatarSize: tokens.avatarSize,
    controlSize: tokens.controlSize,
    fontFamily: Object.fromEntries(
      Object.keys(tokens.typography.fontSize).map((k) => [k, tokens.typography.fontFamily.sans])
    ) as ThemeConfig['fontFamily'],
    fontFamilyMono: Object.fromEntries(
      Object.keys(tokens.typography.fontSize).map((k) => [k, tokens.typography.fontFamily.mono])
    ) as ThemeConfig['fontFamilyMono'],
    fontSize: tokens.typography.fontSize,
    fontWeight: tokens.typography.fontWeight,
    lineHeight: tokens.typography.lineHeight,
    textTransform: tokens.typography.textTransform,
    shadow: tokens.shadows,
  };
}

export function resolveTheme(config: ThemeConfig, activeColorScheme: ColorScheme): Theme {
  const spectrum = activeColorScheme === 'light' ? config.lightSpectrum : config.darkSpectrum;
  const color = activeColorScheme === 'light' ? config.lightColor : config.darkColor;
  return { ...config, activeColorScheme, spectrum, color };
}

export const defaultTheme = createThemeConfig('default');
export const cryptoTheme = createThemeConfig('crypto');
export const stocksTheme = createThemeConfig('stocks');
