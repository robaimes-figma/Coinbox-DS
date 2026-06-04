# Coinbox Components Reference

78 components in `@devmaprivate/coinbox-ds`. Import from the package root unless noted.

```tsx
import { Button, Input, PortfolioCard, ThemeProvider, cryptoTheme } from '@devmaprivate/coinbox-ds';
```

---

## Primitives

Building blocks for custom layouts when no composed component fits.

| Component | Props | Use |
|-----------|-------|-----|
| `Box` | `padding`, `backgroundColor`, `borderRadius` | Generic container |
| `Stack` / `VStack` / `HStack` | `spacing`, `align`, `justify`, `fullWidth` | Flex layouts |
| `Flex` | flex props | Inline flex |
| `Grid` | columns, gap | Grid layouts |
| `Spacer` | flex grow | Push items apart |
| `Divider` | horizontal rule | Section separators |
| `Text` | `font`, `color`, `as`, `truncate`, `mono` | Base typography |
| `Display1`–`Display3` | `Text` props | Marketing display type |
| `Title1`–`Title3` | `Text` props | Headings |
| `Headline`, `Body`, `Label`, `Caption` | `Text` props | UI copy |
| `Code`, `Legal` | `Text` props | Monospace / legal text |

---

## Actions

| Component | Variants / sizes | When to use |
|-----------|------------------|-------------|
| **Button** | `variant`: `primary`, `secondary`, `ghost`, `destructive`, `positive`; `size`: `sm`, `md`, `lg`; `loading`, `fullWidth`, `leftIcon`, `rightIcon` | All clickable actions |
| **IconButton** | `variant`, `size`, `aria-label` required | Toolbar icons, close buttons |
| **Link** | `href`, underline | Inline text links |

```tsx
<Button variant="primary" size="md">Buy BTC</Button>
<Button variant="secondary">Cancel</Button>
<Button variant="ghost">View details</Button>
<Button variant="destructive">Remove wallet</Button>
<Button variant="positive">Confirm deposit</Button>
<Button loading>Sending…</Button>
```

**Hierarchy:** One `primary` per section. Secondary actions → `secondary` or `ghost`.

---

## Form inputs

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **FormPanel** | `title`, `description`, `children` (fields slot), `actions` (actions slot) | Composable forms — Figma slots demo |
| **Input** | `label`, `hint`, `error`, `fullWidth`, `type` | Text, email, password fields |
| **SearchInput** | extends Input | Asset search (preset placeholder) |
| **FormField** | `label`, `error`, `hint`, `children` | Wrap custom controls |
| **TextArea** | `label`, `rows`, `error` | Multi-line input |
| **PinInput** | `length`, `onComplete` | 2FA, verification codes |
| **SearchBar** | `placeholder`, `onSearch` | Prominent search UI |
| **Slider** | `min`, `max`, `value` | Amount ranges |
| **RadioGroup** | `options`, `value`, `onChange` | Exclusive choices |
| **Switch** | `checked`, `onChange`, `label` | Toggle settings |
| **Checkbox** | `checked`, `label` | Multi-select options |
| **Select** | `options`, `value`, `label` | Dropdown selection |

```tsx
<Input label="Email" type="email" hint="We'll never share your email" />
<Input label="Amount" error="Insufficient balance" />
<PinInput length={6} onComplete={(code) => verify(code)} />
```

Always pair inputs with `label`. Show `error` text inline — do not use alert dialogs for validation.

---

## Feedback & status

| Component | Variants | When to use |
|-----------|----------|-------------|
| **Alert** | `info`, `positive`, `negative`, `warning` | Inline page alerts |
| **Banner** | `info`, `positive`, `negative`, `warning` | Full-width page notices |
| **Toast** | message, duration | Transient success/info |
| **Snackbar** | action label | Undo / retry prompts |
| **Spinner** | `size` | Inline loading |
| **Skeleton** | width, height | Text placeholder |
| **ProgressBar** | `value`, `max` | Determinate progress |
| **SkeletonCard** | — | Card-shaped loading |
| **LoadingOverlay** | — | Full-section loading |
| **Coachmark** | steps | Feature discovery |
| **NotificationBell** | `count` | Nav notification indicator |
| **Carousel** | slides | Marketing content rotation |

```tsx
<Alert variant="negative">Unable to connect wallet. Try again.</Alert>
<Banner variant="info">Trading fees reduced this week.</Banner>
```

---

## Overlays

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **Modal** | `open`, `onClose`, `title`, `footer` | Focused tasks, forms |
| **Drawer** | `open`, `side`, `title` | Side detail panels (desktop) |
| **BottomSheet** | `open`, `title` | Mobile action sheets |
| **Tooltip** | `content`, `children` | Icon hints |
| **ConfirmDialog** | `title`, `message`, `confirmLabel`, `destructive` | Destructive confirmations |
| **Dropdown** | `trigger`, `items` | Menu actions |

```tsx
<Modal open={open} onClose={() => setOpen(false)} title="Send BTC">
  <TradeForm asset="BTC" />
</Modal>
<ConfirmDialog destructive confirmLabel="Delete wallet" ... />
```

One overlay at a time. Prefer `Drawer` for contextual detail; `Modal` for decisions.

---

## Navigation

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **Navbar** | `logo`, `links`, `ctaLabel`, `onCtaClick` | Top app/marketing nav |
| **Sidebar** | `items`, `activeId` | Desktop app navigation |
| **BottomNav** | `items`, `activeId` | Mobile tab bar |
| **Tabs** | `items`, `activeId`, `onChange` | Section switching |
| **Breadcrumb** | `items` | Hierarchy wayfinding |
| **SectionHeader** | `title`, `subtitle`, `action` | Page section titles |
| **Pagination** | `page`, `totalPages` | Table paging |
| **Stepper** | `steps`, `activeStep` | Multi-step flows |

```tsx
<Navbar
  links={[
    { label: 'Portfolio', href: '/portfolio', active: true },
    { label: 'Trade', href: '/trade' },
  ]}
  ctaLabel="Deposit"
/>
<SectionHeader title="Watchlist" action={<Button variant="ghost">Edit</Button>} />
```

---

## Data display

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **Table** | `columns`, `data` | Tabular data |
| **Badge** | `variant`: `default`, `primary`, `positive`, `negative`, `warning`, `crypto`, `stocks`; `size`: `sm`, `md`; `dot` | Status pills |
| **Chip** | `variant`, `selected`, `onClick` | Filter toggles |
| **Tag** | `label`, `onRemove` | Removable labels |
| **FilterChip** | `label`, `active` | Filter bar |
| **Avatar** | `src`, `initials`, `size` | User/asset avatars |
| **ListCell** | `title`, `subtitle`, `leading`, `trailing` | Generic list rows |
| **Accordion** | `items` | Expandable FAQ |
| **Collapsible** | `title`, `children` | Show/hide sections |
| **EmptyState** | `title`, `description`, `action` | Zero-data states |

```tsx
<Badge variant="crypto">crypto</Badge>
<Badge variant="positive" dot>Active</Badge>
<EmptyState title="No transactions" description="Buy your first asset to get started." action={<Button>Explore assets</Button>} />
```

---

## Cards

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **Card** | `padding`: `sm`, `md`, `lg`; `elevated` | Base container |
| **CardHeader** | `title`, `subtitle`, `action` | Card title row |
| **StatCard** | `label`, `value`, `change` | KPI metrics |
| **PortfolioCard** | `title`, `totalValue`, `changePercent`, `productType`, `holdings` | Portfolio summary |
| **PricingCard** | `tier`, `price`, `features` | Subscription tiers |
| **ChartCard** | `title`, `children` | Chart wrapper |
| **MetricTile** | `label`, `value` | Compact stat |
| **MediaCard** | `image`, `title`, `description` | Content cards |
| **ActionCard** | `title`, `description`, `action` | CTA cards |

```tsx
<PortfolioCard
  title="Crypto Portfolio"
  totalValue={18432.50}
  changePercent={5.67}
  productType="crypto"
  holdings={12}
/>
<StatCard label="24h Volume" value="$2.4B" change={12.3} />
```

---

## Typography (showcase)

| Component | Use |
|-----------|-----|
| **TypographyShowcase** | Dev/demo — all scales |

Use individual scale components (`Title1`, `Body`, etc.) in production UI.

---

## Crypto & trading

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **PriceDisplay** | `value`, `changePercent`, `size`: `sm`, `md`, `lg`, `currency` | Prices with optional change |
| **AssetRow** | `symbol`, `name`, `price`, `changePercent`, `type`, `iconUrl`, `onClick` | Asset list item |
| **PercentChange** | `value` | Standalone % change |
| **SegmentedControl** | `options`, `value` | Buy/Sell toggle |
| **TradeForm** | `asset`, `side` | Buy/sell form block |
| **WalletAddress** | `address`, `truncated` | Copyable address |
| **OrderBookRow** | `price`, `size`, `side` | Order book line |
| **MarketTicker** | `items` | Scrolling ticker |
| **CryptoIcon** | `symbol`, `size` | Asset icon placeholder |
| **BalanceRow** | `label`, `value` | Balance line item |
| **TransactionRow** | `type`, `amount`, `date`, `status` | Activity feed item |

```tsx
<AssetRow symbol="BTC" name="Bitcoin" price={67432} changePercent={2.14} type="crypto" />
<PriceDisplay value={18432.50} changePercent={-1.24} size="lg" />
<SegmentedControl options={['Buy', 'Sell']} value="Buy" />
<WalletAddress address="0x71C7656EC7ab88b098defB751B7401B5f6d8976F" />
```

**Type prop:** `crypto` | `stock` on `AssetRow` — controls badge variant.

---

## Marketing

| Component | Key props | When to use |
|-----------|-----------|-------------|
| **Hero** | `title`, `subtitle`, `primaryCta`, `secondaryCta` | Landing hero |
| **Carousel** | slides | Feature carousel |

```tsx
<Hero
  title="Trade crypto with confidence"
  subtitle="Buy, sell, and manage your portfolio in one place."
  primaryCta="Get started"
  secondaryCta="Learn more"
/>
```

Hero uses `bgPrimaryWash` → `bg` gradient. Center-aligned, max-width 720px.

---

## Component pairing patterns

### Crypto portfolio page
`Navbar` → `PortfolioCard` → `SectionHeader` → `AssetRow` × n → `Button primary`

### Trade screen
`AssetRow` → `SegmentedControl` → `TradeForm` → `Button primary` → `ConfirmDialog`

### Stock watchlist
`Navbar` → `Tabs` → `Table` with `PriceDisplay` in cells → `MarketTicker`

### Settings
`Sidebar` → `SectionHeader` → `ListCell` rows → `Switch` / `Select`

### Onboarding
`Stepper` → `Input` / `PinInput` → `Button primary` → `Toast`

### Error state
`EmptyState` or `Alert variant="negative"` + `Button secondary` retry

---

## Props conventions

- **Currency values:** pass numbers (67432.50), not formatted strings — `PriceDisplay` handles formatting.
- **Percentages:** pass raw numbers (2.14 = +2.14%), not "2.14%".
- **Callbacks:** `onClick`, `onChange`, `onClose`, `onComplete` — standard React patterns.
- **Product context:** set via `ThemeProvider` theme, not per-component color overrides.

---

## Do not recreate

If a component exists in this list, import it. Do not rebuild with `<div>` + inline styles. The design system ensures Coinbase-correct spacing, color, and accessibility.
