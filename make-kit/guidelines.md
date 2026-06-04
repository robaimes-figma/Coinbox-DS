# Coinbox Design System — Guidelines for Figma Make

Use this document when generating prototypes for **Coinbox**, a Coinbase-inspired fintech design system for crypto and stocks products. Always prefer components from `@devmaprivate/coinbox-ds` over custom UI.

## Design intent

Coinbox follows Coinbase CDS (Coinbase Design System) principles:

- **Clarity over decoration** — financial interfaces must be scannable, trustworthy, and unambiguous.
- **Semantic color, not raw hex** — never hardcode colors; use theme tokens (`fg`, `bgPrimary`, `fgPositive`, etc.).
- **Confident hierarchy** — one primary action per view; secondary actions use `secondary` or `ghost` buttons.
- **Data-first typography** — prices, balances, and percentages use monospace/tabular numerals via `PriceDisplay` or `.coinbox-mono`.
- **Calm density** — generous whitespace (8px grid), restrained borders, subtle elevation only where needed.
- **Accessible by default** — visible focus rings, sufficient contrast, labels on all inputs, `aria-*` on interactive elements.

## Package setup

```tsx
import '@devmaprivate/coinbox-ds/styles.css';
import {
  ThemeProvider,
  cryptoTheme,
  stocksTheme,
} from '@devmaprivate/coinbox-ds';
```

Wrap the entire app:

```tsx
// Crypto trading app
<ThemeProvider theme={cryptoTheme} activeColorScheme="light">
  {children}
</ThemeProvider>

// Stocks / equities app
<ThemeProvider theme={stocksTheme} activeColorScheme="light">
  {children}
</ThemeProvider>
```

## Product themes

| Theme | Use for | Accent | Key tokens |
|-------|---------|--------|------------|
| `cryptoTheme` | Wallets, trading, DeFi, NFTs | Blue (`#0052FF`) | `chartLine`, `walletBg`, `stakingBg` |
| `stocksTheme` | Equities, ETFs, portfolios | Green | `chartLine`, `marketOpen`, `marketClosed`, `dividendBg` |
| `defaultTheme` | Marketing, neutral admin | Blue default | Base brand semantics |

**Rule:** Pick one product theme per prototype. Do not mix crypto blue and stocks green accents in the same flow unless comparing products side-by-side.

## Layout patterns

### App shell (crypto / stocks)

```
Navbar (sticky)
├── Sidebar OR BottomNav (mobile)
└── Main content
    ├── SectionHeader
    ├── Content (Cards, Tables, AssetRows)
    └── Optional: Modal / Drawer for detail
```

### Dashboard

```
SectionHeader → StatCard grid (2–4 columns)
PortfolioCard → AssetRow list → ChartCard
```

### Trading flow

```
AssetRow (select) → TradeForm → ConfirmDialog → Toast (success)
```

### Marketing landing

```
Navbar → Hero → Carousel / MediaCard grid → PricingCard → Footer (Legal)
```

## Spacing & layout primitives

Use layout primitives from the package — do not use arbitrary pixel margins:

```tsx
import { VStack, HStack, Box, Grid } from '@devmaprivate/coinbox-ds';
```

| Pattern | Primitive | Typical spacing |
|---------|-----------|-----------------|
| Vertical sections | `VStack spacing={3}` | 24px between blocks |
| Horizontal toolbars | `HStack spacing={2}` | 16px between items |
| Page padding | `Box padding={3}` | 24px |
| Card internals | `VStack spacing={1.5}` | 12px |

Base unit is **8px**. Valid spacing keys: `0`, `0.25`, `0.5`, `0.75`, `1`, `1.5`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`.

## Color usage rules

| Intent | Token | Never use |
|--------|-------|-----------|
| Body text | `fg` | Pure black `#000` |
| Secondary text | `fgMuted` | Low-contrast gray hex |
| Links, active nav | `fgPrimary` | Random blue |
| Primary CTA fill | `bgPrimary` + `fgInverse` text | Gradients on buttons |
| Page background | `bg` | Dark bg in light mode |
| Cards on page | `bg` or `bgElevation1` | Transparent cards on white |
| Dividers | `bgLine` | `#eee` |
| Price up | `fgPositive` / `assetPositive` | Custom green |
| Price down | `fgNegative` / `assetNegative` | Custom red |
| Warnings | `fgWarning`, `bgWarningWash` | Yellow text on white |
| Destructive actions | `destructive` Button variant | Red primary buttons for non-destructive actions |

## Component selection (quick reference)

| Need | Component |
|------|-----------|
| Primary action | `Button variant="primary"` |
| Cancel / back | `Button variant="ghost"` or `secondary` |
| Delete / remove funds | `Button variant="destructive"` |
| Buy / deposit success | `Button variant="positive"` |
| Icon-only action | `IconButton` |
| Text field | `Input` with `label` |
| OTP / 2FA | `PinInput` |
| Asset list row | `AssetRow` |
| Portfolio summary | `PortfolioCard` |
| Price with change | `PriceDisplay` |
| Inline alert | `Alert` |
| Page-level notice | `Banner` |
| Transient feedback | `Toast` or `Snackbar` |
| Confirmation | `ConfirmDialog` |
| Full-screen focus | `Modal` |
| Side panel | `Drawer` |
| Mobile sheet | `BottomSheet` |
| Tabbed content | `Tabs` |
| Data table | `Table` |
| Empty list | `EmptyState` |
| Loading list | `Skeleton` or `SkeletonCard` |
| Landing hero | `Hero` |

See `components.md` for the full catalog.

## Typography rules

| Content | Component / scale |
|---------|-------------------|
| Marketing headline | `Display1`–`Display3` or `Title1` |
| Section title | `Title2` or `SectionHeader` |
| Card title | `Title3` or `Headline` |
| Body copy | `Body` |
| Form labels | `Input` built-in label or `Label` |
| Captions, metadata | `Caption` |
| Legal / disclaimers | `Legal` |
| Prices & balances | `PriceDisplay` (never plain `Text`) |
| Code / addresses | `Code` or `WalletAddress` |

**Do not** use raw `<h1>`–`<h6>` or arbitrary `fontSize` values.

## Motion & states

- **Loading:** Use `Spinner` for inline/button loading; `Skeleton` for content placeholders; `loading` prop on `Button`.
- **Hover:** List rows (`AssetRow`, `ListCell`) use subtle background change — do not add scale transforms to financial data rows.
- **Feedback:** Success → `Toast`; errors → `Alert variant="negative"` or inline `Input error`; confirmations → `ConfirmDialog`.

## Dark mode

Set `activeColorScheme="dark"` on `ThemeProvider`. Semantic tokens auto-resolve — do not swap hex values manually. Marketing heroes may use `bgPrimaryWash` gradients in both modes.

## Anti-patterns (never do)

- Custom buttons styled with inline CSS instead of `Button`
- Rainbow charts — use `chartLine` / `chartFill` from active product theme
- More than one primary button per section
- Stock tickers built with plain divs — use `MarketTicker`
- Wallet addresses as unstyled strings — use `WalletAddress`
- Mixing Inter/system fonts — inherit from `ThemeProvider` / `styles.css`
- Nested modals
- Tables without `Table` component headers

## Example: crypto portfolio screen

```tsx
import '@devmaprivate/coinbox-ds/styles.css';
import {
  ThemeProvider, cryptoTheme, Navbar, SectionHeader,
  PortfolioCard, AssetRow, VStack, Button,
} from '@devmaprivate/coinbox-ds';

export default function Portfolio() {
  return (
    <ThemeProvider theme={cryptoTheme} activeColorScheme="light">
      <Navbar links={[
        { label: 'Portfolio', href: '#', active: true },
        { label: 'Trade', href: '#' },
        { label: 'Earn', href: '#' },
      ]} />
      <VStack spacing={3} style={{ padding: 24, maxWidth: 960, margin: '0 auto' }}>
        <SectionHeader title="Your portfolio" action={<Button variant="ghost">View all</Button>} />
        <PortfolioCard
          title="Total balance"
          totalValue={18432.50}
          changePercent={5.67}
          productType="crypto"
          holdings={12}
        />
        <AssetRow symbol="BTC" name="Bitcoin" price={67432} changePercent={2.14} type="crypto" />
        <AssetRow symbol="ETH" name="Ethereum" price={3421} changePercent={-1.02} type="crypto" />
      </VStack>
    </ThemeProvider>
  );
}
```

## Related docs

- `tokens.md` — color, spacing, radius token reference
- `styles.md` — typography, elevation, layout, theming
- `components.md` — full component API and variants
