# Coinbox Design System

A production-grade React design system built from [Coinbase CDS](https://github.com/coinbase/cds) open-source tokens, tailored for building full-featured crypto and stocks applications.

## What's included

| Layer | Contents |
|-------|----------|
| **Tokens** | Full CDS spectrum (11 hues × 11 steps), semantic colors, spacing, radius, typography, shadows |
| **Product themes** | `crypto` (blue accent) and `stocks` (green accent) extended color collections |
| **Primitives** | Box, Stack, VStack, HStack, Flex, Grid, Text, Divider, Spacer |
| **Components** | 78 React components across buttons, inputs, overlays, navigation, cards, crypto/trading, typography |
| **Showcase** | Standalone HTML preview — no build step |
| **Figma** | `figma-import.json` with Brand Tokens + Product Theme extended collections |

## Quick start

```bash
npm install
npm run build:showcase
open ds-output/showcase/index.html
```

## Install as a private package (Figma Make)

Published to your org's **Figma private npm registry** as `@devmaprivate/coinbox-ds` for use in [Figma Make kits](https://developers.figma.com/docs/code/bring-your-design-system-package/).

### One-time setup (maintainers)

1. In Figma **Admin → Resources → npm registry**, copy the `.npmrc` snippet (org admin).
2. Save it as a local `.npmrc` in this repo (gitignored — never commit tokens).
### Publish to Figma

1. In Figma **Admin → Resources → npm registry → View configuration**, copy the snippet.
2. Paste it into **`.npmrc`** in this repo root — **not** `.npmrc.example` (that file can be committed to git).
3. Save `.npmrc`, then publish:

```bash
npm run publish:figma
```

If you get `401` / `token_invalid`, open **View configuration** again (this invalidates the old token), copy the new snippet, and replace the contents of `.npmrc`.

### Use in a Make kit

```bash
npm install @devmaprivate/coinbox-ds
```

```tsx
import '@devmaprivate/coinbox-ds/styles.css';
import {
  ThemeProvider,
  cryptoTheme,
  Button,
  PortfolioCard,
} from '@devmaprivate/coinbox-ds';
```

See [Figma docs: Bring your design system package to a Make kit](https://developers.figma.com/docs/code/bring-your-design-system-package/).

### Make kit guidelines

Context files for Figma Make live in [`make-kit/`](make-kit/):

- `guidelines.md` — design intent and layout patterns
- `components.md` — all 78 components with variants
- `styles.md` — typography, spacing, product themes
- `tokens.md` — semantic token reference

Add these to your Make kit so generated prototypes follow Coinbase design conventions.

## Usage in React

```tsx
import {
  ThemeProvider,
  cryptoTheme,
  stocksTheme,
  Button,
  PortfolioCard,
  AssetRow,
} from './ds-output';

function App() {
  return (
    <ThemeProvider theme={cryptoTheme} activeColorScheme="light">
      <PortfolioCard
        title="Crypto Portfolio"
        totalValue={18432.5}
        changePercent={5.67}
        productType="crypto"
        holdings={12}
      />
      <AssetRow symbol="BTC" name="Bitcoin" price={67432} changePercent={2.14} type="crypto" />
      <Button variant="primary">Buy BTC</Button>
    </ThemeProvider>
  );
}
```

## Product themes

Switch between crypto (blue) and stocks (green) by changing the theme config:

```tsx
<ThemeProvider theme={cryptoTheme}>...</ThemeProvider>
<ThemeProvider theme={stocksTheme}>...</ThemeProvider>
```

Each theme overrides semantic tokens (`fgPrimary`, `bgPrimary`, `bgPrimaryWash`, `chartLine`, etc.) while sharing the same component API.

## Token source

Tokens are sourced from Coinbase's open-source design system ([CDS defaultTheme](https://github.com/coinbase/cds/blob/master/packages/web/src/themes/defaultTheme.ts)), not scraped from coinbase.com (Cloudflare-protected). This is the authoritative source used in Coinbase App, Wallet, and Base.

## Figma variable architecture (Extended Collections)

Uses Figma **Extended Collections** — not separate mode-based product collections:

```
Brand Tokens (base)          Light / Dark
  ├── Crypto (extended)      inherits Light/Dark · blue accent overrides
  └── Stocks (extended)      inherits Light/Dark · green accent overrides
```

| Collection | Type | Modes | Purpose |
|------------|------|-------|---------|
| **Brand Tokens** | Base | Light, Dark | Full spectrum + semantic + spacing/radius |
| **Crypto** | Extended | Light, Dark | Overrides `fgPrimary`, `bgPrimary`, `chartLine`, etc. to blue |
| **Stocks** | Extended | Light, Dark | Overrides same semantics to green |

## Figma file structure

The [Coinbox Design System](https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8) file is organized as:

| Page | Contents |
|------|----------|
| **Cover** | File intro and inventory |
| **Foundations** | Colors, typography, spacing, extended collection demos (Light + Dark) |
| **Components** | 78 components in 11 categorized sections with labeled grid cells |

**Components page sections:** Extended Collections → Actions → Form Inputs → Feedback → Overlays → Navigation → Data Display → Cards → Typography → Crypto & Trading → Marketing

Each component sits in a preview cell with name + type label, inside a wrapping grid under its section header.

See `ds-output/themes/extendedCollections.ts` and `ds-output/figma-import.json`.

## Figma Code Connect

Maps all 78 Figma components to their React counterparts for Dev Mode snippets.

### Files

| File | Purpose |
|------|---------|
| [`figma.config.json`](figma.config.json) | CLI config — include globs, import path aliases |
| [`ds-output/components/*.figma.ts`](ds-output/components/) | Template files (one per component, colocated with source) |
| [`ds-output/code-connect-manifest.json`](ds-output/code-connect-manifest.json) | Node IDs + URLs for all mappings |
| [`scripts/generate-code-connect.cjs`](scripts/generate-code-connect.cjs) | Regenerates `.figma.ts` from the registry |

### Setup

```bash
npm install
npm run code-connect:generate   # regenerate .figma.ts after component changes
```

### Publish to Figma (requires Org/Enterprise Dev seat)

```bash
export FIGMA_ACCESS_TOKEN=figd_...
npm run code-connect:preview    # preview snippets locally
npm run code-connect:publish      # upload to Figma Dev Mode
```

Components must be **published to a team library** in Figma before Code Connect mappings appear in Dev Mode.

### Example template (`Button.figma.ts`)

```ts
// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/...?node-id=3-10
import figma from 'figma'
const instance = figma.selectedInstance
const variant = instance.getEnum('Variant', {
  Primary: 'primary',
  Secondary: 'secondary',
  Ghost: 'ghost',
  Destructive: 'destructive',
})
export default {
  example: figma.code`<Button variant="${variant}">Primary</Button>`,
  imports: ['import { Button } from "@coinbox/components/Button"'],
  id: 'button',
}
```

## Regenerate tokens

```bash
npm run generate:tokens
npm run build:showcase
node scripts/generate-figma-import.cjs
```
