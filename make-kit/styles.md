# Coinbox Styles Reference

Visual language rules for Figma Make prototypes. All styles flow from `ThemeProvider` + `@devmaprivate/coinbox-ds/styles.css`.

## Typography

### Font families

| Role | Stack |
|------|-------|
| Sans (UI) | Coinbase Sans, Inter, system-ui |
| Mono (financial data) | Coinbase Mono, SF Mono, Roboto Mono |

Import `styles.css` — do not load Google Fonts separately unless Coinbase fonts are unavailable (fallback to Inter is acceptable).

### Type scale

| Scale | Size | Weight | Line height | Use |
|-------|------|--------|-------------|-----|
| `display1` | 4rem (64px) | 400 | 4.5rem | Hero marketing |
| `display2` | 3rem (48px) | 400 | 3.5rem | Large marketing |
| `display3` | 2.5rem (40px) | 400 | 3rem | Feature headlines |
| `title1` | 1.75rem (28px) | 600 | 2.25rem | Page titles |
| `title2` | 1.75rem (28px) | 400 | 2.25rem | Subdued page titles |
| `title3` | 1.25rem (20px) | 600 | 1.75rem | Card / section titles |
| `title4` | 1.25rem (20px) | 400 | 1.75rem | Subsection titles |
| `headline` | 1rem (16px) | 600 | 1.5rem | Emphasized body, nav brand |
| `body` | 1rem (16px) | 400 | 1.5rem | Paragraphs, descriptions |
| `label1` | 0.875rem (14px) | 600 | 1.25rem | Form labels, row titles |
| `label2` | 0.875rem (14px) | 400 | 1.25rem | Secondary labels |
| `caption` | 0.8125rem (13px) | 600 uppercase | 1rem | Metadata, timestamps, badges |
| `legal` | 0.8125rem (13px) | 400 | 1rem | Disclaimers, footnotes |

### Typography components

```tsx
import {
  Display1, Title1, Title3, Headline, Body, Label, Caption, Legal, Code,
} from '@devmaprivate/coinbox-ds';

<Title1 color="fg">Portfolio</Title1>
<Body color="fgMuted">Last updated 2 min ago</Body>
<Caption>24H VOLUME</Caption>
```

### Financial numerals

Prices, balances, percentages, and order sizes **must** use tabular monospace:

```tsx
import { PriceDisplay, PercentChange, BalanceRow } from '@devmaprivate/coinbox-ds';

<PriceDisplay value={67432.50} changePercent={2.14} size="lg" />
```

Or apply utility class: `className="coinbox-mono"` with `font-variant-numeric: tabular-nums`.

**Alignment:** Right-align numeric columns in tables and asset lists.

## Color & surfaces

### Surface hierarchy (light mode)

1. **Page** — `bg` (white)
2. **Inset sections** — `bgAlternate` or `bgSecondaryWash`
3. **Cards** — `bg` with `1px solid var(--color-bgLine)` border OR `elevated` Card with `elevation1`
4. **Floating** — `bgElevation2` + `elevation2` shadow (dropdowns, popovers)
5. **Overlay** — `bgOverlay` scrim behind modals

### Surface hierarchy (dark mode)

- Page: `bg` (`rgb(10,11,13)`)
- Cards: `bgElevation1` / `bgElevation2`
- Avoid pure white text blocks on dark — use `bgSecondary` for nested panels

### Primary brand usage

- **One** `bgPrimary` filled element per viewport section (the main CTA).
- `fgPrimary` for links, active tab, selected nav — not for large text blocks.
- `bgPrimaryWash` for hero backgrounds and feature callouts — never as body text color.

### Status color

| State | Text | Background (soft) |
|-------|------|-------------------|
| Positive / gain | `fgPositive` | `bgPositiveWash` |
| Negative / loss | `fgNegative` | `bgNegativeWash` |
| Warning | `fgWarning` | `bgWarningWash` |
| Info | `fgPrimary` | `bgPrimaryWash` |

Percent changes: green up ▲, red down ▼ — use `PercentChange` or `PriceDisplay` built-in formatting.

## Spacing & rhythm

### 8px grid

All padding and gaps should use token spacing keys (multiples of 8px).

| Context | Spacing |
|---------|---------|
| Page horizontal padding | `3` (24px) mobile, `4`–`6` desktop |
| Between major sections | `4`–`6` (32–48px) |
| Card internal padding | `md` = 16px, `lg` = 24px |
| Form field gap | `0.5`–`1` (4–8px) |
| Button icon gap | `1` (8px) |
| List row padding | `1.5` vertical, `2` horizontal |

### Layout primitives

```tsx
<VStack spacing={3} align="stretch" fullWidth>
  <SectionHeader title="Assets" />
  <AssetRow ... />
</VStack>

<HStack spacing={2} justify="space-between" align="center">
  <Headline>Balance</Headline>
  <PriceDisplay value={1234.56} size="md" />
</HStack>
```

## Border & radius

| Element | Radius | Border |
|---------|--------|--------|
| Button sm | `200` (8px) | none or 1px `bgLine` (secondary) |
| Button md/lg | `300` (12px) | same |
| Input | `200` (8px) | 1px `bgLine`, error → `bgNegative` |
| Card | `300` (12px) | 1px `bgLine` |
| Badge / Tag | pill (`1000`) | none |
| Modal | `500` (24px) | none |
| Avatar | 50% | none |

## Elevation

Coinbase aesthetic is **flat-first**. Use elevation only for:

- Dropdown menus (`elevation2`)
- Modals (border + overlay, minimal shadow)
- Sticky navbar (border-bottom only, no shadow)

Do not stack multiple shadow levels on one screen.

## Focus & interaction

Global focus ring (from `styles.css`):

```css
:focus-visible {
  outline: 2px solid var(--color-bgPrimary);
  outline-offset: 2px;
}
```

- Buttons apply focus ring on keyboard focus.
- Disabled: `opacity: 0.5`, `cursor: not-allowed`.
- Hover on rows: `background: var(--color-bgSecondaryWash)` — 150ms transition.

## Product theme styling

### Crypto (`cryptoTheme`)

- Primary accent: Coinbase blue `#0052FF`
- Charts: blue line + blue fill wash
- Wallet / staking cards: `walletBg`, `stakingBg` subtle blue/indigo washes
- Badge variant: `crypto` (blue subtle fill)

### Stocks (`stocksTheme`)

- Primary accent: green `#098D51`
- Charts: green line + green fill wash
- Market status: `marketOpen` (green dot), `marketClosed` (gray)
- Dividend highlights: `dividendBg`
- Badge variant: `stocks` (green subtle fill)

## Responsive behavior

| Breakpoint | Pattern |
|------------|---------|
| `< md` | `BottomNav` instead of `Sidebar`; single-column cards; full-width buttons |
| `md+` | `Sidebar` + content; 2-column stat grids |
| `lg+` | 3–4 column `StatCard` grids; side-by-side chart + table |

Max content width for marketing: **720px** centered (`Hero` pattern).
Max content width for app dashboards: **960–1200px**.

## Animation

Built-in keyframes in `styles.css`:

| Name | Use |
|------|-----|
| `coinbox-spin` | `Spinner` |
| `coinbox-shimmer` | `Skeleton` loading |
| `coinbox-ticker` | `MarketTicker` horizontal scroll |

Keep animations functional — no decorative motion on financial figures.

## Theming API

```tsx
import { ThemeProvider, cryptoTheme, useTheme } from '@devmaprivate/coinbox-ds';

function App() {
  return (
    <ThemeProvider theme={cryptoTheme} activeColorScheme="light">
      <Dashboard />
    </ThemeProvider>
  );
}

function Dashboard() {
  const { theme } = useTheme();
  // theme.color.fgPrimary, theme.space['2'], etc.
}
```

## Import checklist for every Make file

1. `@devmaprivate/coinbox-ds/styles.css`
2. `ThemeProvider` wrapping root
3. Correct product theme (`cryptoTheme` | `stocksTheme`)
4. Components from package — no duplicate UI primitives
