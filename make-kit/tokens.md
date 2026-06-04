# Coinbox Tokens Reference

Tokens are sourced from [Coinbase CDS](https://github.com/coinbase/cds) `defaultTheme.ts`. At runtime, `ThemeProvider` injects CSS variables. In code, reference semantic names — never raw spectrum hex in components.

## CSS variable format

ThemeProvider maps tokens to CSS custom properties:

```
--color-{semanticName}     e.g. --color-fg, --color-bgPrimary
--space-{key}              e.g. --space-2 → 16px
--borderRadius-{key}       e.g. --borderRadius-200 → 8px
--fontSize-{scale}         e.g. --fontSize-label1 → 0.875rem
--shadow-{key}             e.g. --shadow-elevation1
```

Use in custom layouts only when no component exists:

```tsx
style={{ color: 'var(--color-fgMuted)', padding: 'var(--space-3)' }}
```

## Color architecture

```
Spectrum (primitives)     blue0–blue100, gray0–gray100, green, red, etc.
        ↓
Semantic (Brand Tokens)   fg, bg, bgPrimary, fgPositive — Light / Dark modes
        ↓
Product extended          Crypto (blue accent) | Stocks (green accent)
```

### Spectrum colors

11 hues × 11 steps (0, 5, 10, 15, 20, 30, 40, 50, 60, 70, 80, 90, 100):

`blue`, `green`, `orange`, `gray`, `indigo`, `pink`, `purple`, `red`, `teal`, `yellow`, `chartreuse`

**Use spectrum only in token definitions — not in application UI.**

### Semantic colors (Brand Tokens)

#### Foreground

| Token | Light | Purpose |
|-------|-------|---------|
| `fg` | `rgb(10,11,13)` | Primary body text |
| `fgMuted` | `rgb(91,97,110)` | Secondary text, placeholders |
| `fgInverse` | `rgb(255,255,255)` | Text on primary/destructive fills |
| `fgPrimary` | `rgb(0,82,255)` | Links, active states, brand accent text |
| `fgPositive` | `rgb(9,133,81)` | Gains, buy confirmation |
| `fgNegative` | `rgb(207,32,47)` | Losses, errors |
| `fgWarning` | `rgb(207,71,14)` | Caution labels |

#### Background

| Token | Light | Purpose |
|-------|-------|---------|
| `bg` | `rgb(255,255,255)` | Page background |
| `bgAlternate` | `rgb(238,240,243)` | Subtle alternate sections |
| `bgInverse` | `rgb(10,11,13)` | Inverse surfaces |
| `bgOverlay` | `rgba(50,53,61,0.33)` | Modal scrim |
| `bgPrimary` | `rgb(0,82,255)` | Primary button, key CTAs |
| `bgPrimaryWash` | `rgb(245,248,255)` | Hero gradients, highlighted zones |
| `bgSecondary` | `rgb(238,240,243)` | Secondary buttons, chips |
| `bgTertiary` | `rgb(206,210,219)` | Disabled fills, subtle tracks |
| `bgSecondaryWash` | `rgb(247,248,249)` | Nested subtle backgrounds |
| `bgElevation1` | white / dark gray | Raised cards |
| `bgElevation2` | white / darker gray | Popovers, dropdowns |

#### Status backgrounds

| Token | Purpose |
|-------|---------|
| `bgPositive` / `bgPositiveWash` | Success fills and soft badges |
| `bgNegative` / `bgNegativeWash` | Error fills and soft badges |
| `bgWarning` / `bgWarningWash` | Warning fills and soft badges |

#### Borders

| Token | Purpose |
|-------|---------|
| `bgLine` | Default dividers, input borders |
| `bgLineHeavy` | Emphasized separators |
| `bgLineInverse` | Borders on inverse surfaces |
| `bgLinePrimary` | Active/selected primary borders |
| `bgLinePrimarySubtle` | Soft primary outlines |

#### Accent pairs (badge / tag fills)

Each accent has subtle + bold pair:

- `accentSubtleBlue` / `accentBoldBlue`
- `accentSubtleGreen` / `accentBoldGreen`
- `accentSubtlePurple` / `accentBoldPurple`
- `accentSubtleYellow` / `accentBoldYellow`
- `accentSubtleRed` / `accentBoldRed`
- `accentSubtleGray` / `accentBoldGray`

### Product theme tokens

Applied when using `cryptoTheme` or `stocksTheme`:

| Token | Crypto | Stocks |
|-------|--------|--------|
| `chartLine` | Blue `#0052FF` | Green `#098D51` |
| `chartFill` | Blue 12% alpha | Green 12% alpha |
| `assetPositive` | Green semantic | Green semantic |
| `assetNegative` | Red semantic | Red semantic |
| `walletBg` | Blue wash | — |
| `stakingBg` | Indigo wash | — |
| `marketOpen` | — | Green |
| `marketClosed` | — | Muted gray |
| `dividendBg` | — | Chartreuse wash |

**Crypto** overrides: `fgPrimary`, `bgPrimary`, `bgPrimaryWash`, `bgLinePrimary`, `chartLine`, `chartFill`, blue accents.

**Stocks** overrides: same semantics with green accent spectrum.

## Spacing scale

8px base grid. Values in pixels:

| Key | px | Key | px |
|-----|-----|-----|-----|
| `0` | 0 | `2` | 16 |
| `0.25` | 2 | `3` | 24 |
| `0.5` | 4 | `4` | 32 |
| `0.75` | 6 | `5` | 40 |
| `1` | 8 | `6` | 48 |
| `1.5` | 12 | `7` | 56 |
| | | `8` | 64 |
| | | `9` | 72 |
| | | `10` | 80 |

## Border radius

| Key | px | Typical use |
|-----|-----|-------------|
| `0` | 0 | Square |
| `100` | 4 | Small chips |
| `200` | 8 | Inputs, small buttons |
| `300` | 12 | Buttons, cards |
| `400` | 16 | Large cards |
| `500` | 24 | Modals, sheets |
| `600`–`900` | 32–56 | Marketing blocks |
| `1000` | pill | Badges, tags, avatars |

## Border width

| Key | px |
|-----|-----|
| `100` | 1 |
| `200` | 2 |
| `300` | 4 |
| `400` | 6 |
| `500` | 8 |

## Shadows

| Key | Value |
|-----|-------|
| `elevation1` | `0px 8px 12px rgba(0,0,0,0.12)` |
| `elevation2` | `0px 8px 24px rgba(0,0,0,0.12)` |

Use sparingly — Coinbase UI is predominantly flat with border separation.

## Icon & avatar sizes

**Icons:** `xs` 12, `s` 16, `m` 24, `l` 32

**Avatars:** `s` 16, `m` 24, `l` 32, `xl` 40, `xxl` 48, `xxxl` 56

## Control sizes

| Control | Size |
|---------|------|
| Checkbox / radio | 20px |
| Switch | 52×32px, thumb 30px |
| Tile | 106px |

## Breakpoints

| Key | px |
|-----|-----|
| `sm` | 640 |
| `md` | 768 |
| `lg` | 1024 |
| `xl` | 1280 |
| `xxl` | 1536 |

## Z-index

| Layer | Value |
|-------|-------|
| `base` | 0 |
| `dropdown` | 100 |
| `sticky` | 200 |
| `modal` | 300 |
| `toast` | 400 |
| `tooltip` | 500 |

## TypeScript access

```tsx
import { tokens, cryptoTheme, stocksTheme } from '@devmaprivate/coinbox-ds';

// Raw token object
tokens.spacing['2'];        // 16
tokens.colors.light.fgPrimary;
tokens.productThemes.crypto.light.chartLine;
```

## Figma parity

Figma variable collections mirror this structure:

- **Brand Tokens** — Light / Dark modes, all semantics
- **Crypto** — extended collection, blue overrides
- **Stocks** — extended collection, green overrides

Components in Figma bind to `semantic/*` variables; the active extended collection determines accent resolution.
