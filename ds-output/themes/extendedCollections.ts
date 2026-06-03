/**
 * Figma Extended Collections mapping
 *
 * Architecture:
 *   Brand Tokens (base)     Light / Dark modes — all spectrum, semantic, spacing, radius
 *     ├── Crypto (extended)  inherits Light/Dark, overrides blue accent semantics
 *     └── Stocks (extended)  inherits Light/Dark, overrides green accent semantics
 *
 * In Figma: apply extended collection to a frame via
 *   frame.setExplicitVariableModeForCollection(cryptoCollection, lightModeId)
 *
 * Components always bind to semantic/* variables — the active extended collection
 * determines whether fgPrimary resolves to blue (Crypto) or green (Stocks).
 */

import type { ColorScheme, ProductTheme } from '../tokens/types';

export type FigmaCollection = 'Brand Tokens' | 'Crypto' | 'Stocks';

export function figmaCollectionForProduct(product: ProductTheme): FigmaCollection {
  if (product === 'crypto') return 'Crypto';
  if (product === 'stocks') return 'Stocks';
  return 'Brand Tokens';
}

/** Semantic variables overridden in each extended collection */
export const extendedCollectionOverrides = {
  Crypto: [
    'fgPrimary', 'bgPrimary', 'bgPrimaryWash', 'bgLinePrimary', 'bgLinePrimarySubtle',
    'accentSubtleBlue', 'accentBoldBlue', 'chartLine', 'chartFill',
  ],
  Stocks: [
    'fgPrimary', 'bgPrimary', 'bgPrimaryWash', 'bgLinePrimary', 'bgLinePrimarySubtle',
    'accentSubtleGreen', 'accentBoldGreen', 'accentSubtleBlue', 'accentBoldBlue',
    'chartLine', 'chartFill',
  ],
} as const;

export interface FigmaVariableContext {
  collection: FigmaCollection;
  colorScheme: ColorScheme;
  extendsBrandTokens: boolean;
}

export function getFigmaVariableContext(product: ProductTheme, scheme: ColorScheme): FigmaVariableContext {
  const collection = figmaCollectionForProduct(product);
  return {
    collection,
    colorScheme: scheme,
    extendsBrandTokens: collection !== 'Brand Tokens',
  };
}
