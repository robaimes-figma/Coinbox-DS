# Font Setup

Coinbase uses proprietary **Coinbase Sans** and **Coinbase Mono** typefaces in production.

This design system uses **Inter** (sans) and **Roboto Mono** (mono) as open-source fallbacks that closely match the Coinbase aesthetic.

## To use official Coinbase fonts

1. Obtain Coinbase Sans / Coinbase Mono from your Coinbase brand kit or CDS package
2. Place `.woff2` files in `ds-output/fonts/`
3. Update `fonts.css`:

```css
@font-face {
  font-family: 'Coinbase Sans';
  src: url('./CoinbaseSans-Regular.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
/* Add additional weights as needed */
```

## Current fallback stack

- **Sans:** Inter → system UI stack
- **Mono:** Roboto Mono → SF Mono stack

Loaded via Google Fonts in `fonts.css`.
