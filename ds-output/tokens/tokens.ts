import rawTokens from './tokens.json';
import type { DesignTokens } from './types';

/** Canonical design tokens sourced from Coinbase CDS open-source defaultTheme */
export const tokens = rawTokens as unknown as DesignTokens;

export const { spacing, borderWidth, borderRadius, iconSize, avatarSize, controlSize, typography, shadows, breakpoints, zIndex } = tokens;

/** Shorthand semantic color accessors for the default light palette */
export const colors = {
  ...tokens.colors.light,
  primary: tokens.colors.light.bgPrimary!,
  secondary: tokens.colors.light.bgSecondary!,
  background: tokens.colors.light.bg!,
  surface: tokens.colors.light.bgAlternate!,
  text: tokens.colors.light.fg!,
  textMuted: tokens.colors.light.fgMuted!,
  border: tokens.colors.light.bgLine!,
  success: tokens.colors.light.fgPositive!,
  warning: tokens.colors.light.fgWarning!,
  error: tokens.colors.light.fgNegative!,
};

export const cryptoColors = tokens.productThemes.crypto;
export const stocksColors = tokens.productThemes.stocks;

export * from './types';
