#!/usr/bin/env node
/**
 * Generates Code Connect template files (.figma.ts) for all Figma components.
 * Run: node scripts/generate-code-connect.cjs
 */
const fs = require('fs');
const path = require('path');

const FILE_KEY = '0lEF7ID4brCUxUw2Urr7x8';
const COMPONENTS_DIR = path.join(__dirname, '..', 'ds-output', 'components');

/** @type {Record<string, { source: string, importName: string, id: string, nodeId: string, variants?: Record<string, Record<string, string>>, booleans?: Record<string, { prop: string, true?: string, false?: string }>, textLayers?: string[], snippet?: (v: string) => string }>} */
const REGISTRY = {
  Button: {
    source: 'ds-output/components/Button.tsx',
    importName: 'Button',
    id: 'button',
    nodeId: '3:10',
    variants: { Variant: { Primary: 'primary', Secondary: 'secondary', Ghost: 'ghost', Destructive: 'destructive' } },
    textLayers: ['Primary', 'Secondary', 'Ghost', 'Destructive'],
    snippet: (body) => `<Button ${body}>Label</Button>`,
  },
  IconButton: {
    source: 'ds-output/components/IconButton.tsx',
    importName: 'IconButton',
    id: 'icon-button',
    nodeId: '19:13',
    variants: { Variant: { Primary: 'primary', Secondary: 'secondary', Ghost: 'ghost' } },
    snippet: (body) => `<IconButton ${body} icon="★" label="Action" />`,
  },
  Link: {
    source: 'ds-output/components/Link.tsx',
    importName: 'Link',
    id: 'link',
    nodeId: '19:6',
    variants: { Variant: { Primary: 'primary', Muted: 'muted' } },
    snippet: (body) => `<Link ${body} href="#">Learn more</Link>`,
  },
  Input: {
    source: 'ds-output/components/Input.tsx',
    importName: 'Input',
    id: 'input',
    nodeId: '14:15',
    variants: { State: { Default: 'default', Filled: 'filled', Error: 'error' } },
    snippet: (body) => {
      if (body.includes('error')) return `<Input label="Email" placeholder="you@example.com" error="Invalid email" fullWidth />`;
      return `<Input label="Email" placeholder="you@example.com" fullWidth />`;
    },
  },
  TextArea: {
    source: 'ds-output/components/TextArea.tsx',
    importName: 'TextArea',
    id: 'textarea',
    nodeId: '24:2',
    snippet: () => `<TextArea label="Notes" placeholder="Add a note..." rows={4} fullWidth />`,
  },
  PinInput: {
    source: 'ds-output/components/PinInput.tsx',
    importName: 'PinInput',
    id: 'pin-input',
    nodeId: '50:41',
    snippet: () => `<PinInput length={4} onComplete={(code) => console.log(code)} />`,
  },
  SearchBar: {
    source: 'ds-output/components/SearchBar.tsx',
    importName: 'SearchBar',
    id: 'search-bar',
    nodeId: '50:44',
    snippet: () => `<SearchBar placeholder="Search assets..." onSearch={(q) => {}} />`,
  },
  Slider: {
    source: 'ds-output/components/SearchBar.tsx',
    importName: 'Slider',
    id: 'slider',
    nodeId: '50:49',
    snippet: () => `<Slider value={50} min={0} max={100} onChange={() => {}} label="Amount" />`,
  },
  RadioGroup: {
    source: 'ds-output/components/SearchBar.tsx',
    importName: 'RadioGroup',
    id: 'radio-group',
    nodeId: '50:57',
    snippet: () => `<RadioGroup name="plan" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} value="a" onChange={() => {}} />`,
  },
  Switch: {
    source: 'ds-output/components/FormControls.tsx',
    importName: 'Switch',
    id: 'switch',
    nodeId: '24:14',
    variants: { State: { Off: 'off', On: 'on' } },
    snippet: (body) => body.includes('on') ? `<Switch checked label="Notifications" onChange={() => {}} />` : `<Switch checked={false} label="Notifications" onChange={() => {}} />`,
  },
  Checkbox: {
    source: 'ds-output/components/FormControls.tsx',
    importName: 'Checkbox',
    id: 'checkbox',
    nodeId: '24:22',
    variants: { State: { Unchecked: 'unchecked', Checked: 'checked' } },
    snippet: (body) => body.includes('checked') ? `<Checkbox checked label="I agree to the terms" onChange={() => {}} />` : `<Checkbox checked={false} label="I agree to the terms" onChange={() => {}} />`,
  },
  Select: {
    source: 'ds-output/components/FormControls.tsx',
    importName: 'Select',
    id: 'select',
    nodeId: '50:61',
    snippet: () => `<Select label="Asset" options={[{ value: 'btc', label: 'Bitcoin' }]} value="btc" onChange={() => {}} />`,
  },
  Alert: {
    source: 'ds-output/components/Alert.tsx',
    importName: 'Alert',
    id: 'alert',
    nodeId: '15:18',
    variants: { Variant: { Info: 'info', Success: 'success', Error: 'error' } },
    snippet: (body) => `<Alert variant="${body.match(/variant="([^"]+)"/)?.[1] ?? 'info'}" title="Notice">Your changes have been saved.</Alert>`,
  },
  Banner: {
    source: 'ds-output/components/Banner.tsx',
    importName: 'Banner',
    id: 'banner',
    nodeId: '22:35',
    variants: { Variant: { Info: 'info', Warning: 'warning', Success: 'success' } },
    snippet: (body) => `<Banner variant="${body.match(/variant="([^"]+)"/)?.[1] ?? 'info'}" message="Verify your identity to continue." onDismiss={() => {}} />`,
  },
  Toast: {
    source: 'ds-output/components/Dropdown.tsx',
    importName: 'Toast',
    id: 'toast',
    nodeId: '51:35',
    snippet: () => `<Toast message="Copied to clipboard" variant="info" onDismiss={() => {}} />`,
  },
  Snackbar: {
    source: 'ds-output/components/Feedback.tsx',
    importName: 'Snackbar',
    id: 'snackbar',
    nodeId: '24:31',
    snippet: () => `<Snackbar open message="Order placed successfully" onDismiss={() => {}} />`,
  },
  Spinner: {
    source: 'ds-output/components/Loader.tsx',
    importName: 'Spinner',
    id: 'spinner',
    nodeId: '51:38',
    snippet: () => `<Spinner size="md" />`,
  },
  Skeleton: {
    source: 'ds-output/components/Loader.tsx',
    importName: 'Skeleton',
    id: 'skeleton',
    nodeId: '23:6',
    snippet: () => `<Skeleton width="100%" height={120} />`,
  },
  ProgressBar: {
    source: 'ds-output/components/Loader.tsx',
    importName: 'ProgressBar',
    id: 'progress-bar',
    nodeId: '23:2',
    snippet: () => `<ProgressBar value={65} label="Uploading..." />`,
  },
  Coachmark: {
    source: 'ds-output/components/Feedback.tsx',
    importName: 'Coachmark',
    id: 'coachmark',
    nodeId: '55:84',
    snippet: () => `<Coachmark title="New: Recurring buys" description="Set up automatic purchases weekly or monthly." />`,
  },
  NotificationBell: {
    source: 'ds-output/components/Feedback.tsx',
    importName: 'NotificationBell',
    id: 'notification-bell',
    nodeId: '55:88',
    snippet: () => `<NotificationBell count={3} />`,
  },
  Modal: {
    source: 'ds-output/components/Modal.tsx',
    importName: 'Modal',
    id: 'modal',
    nodeId: '51:48',
    snippet: () => `<Modal open title="Confirm trade" onClose={() => {}} primaryAction={{ label: 'Confirm', onClick: () => {} }} secondaryAction={{ label: 'Cancel', onClick: () => {} }}>Review your order before submitting.</Modal>`,
  },
  Drawer: {
    source: 'ds-output/components/Overlay.tsx',
    importName: 'Drawer',
    id: 'drawer',
    nodeId: '51:53',
    snippet: () => `<Drawer open title="Filters" onClose={() => {}}>Asset type, date range, status</Drawer>`,
  },
  BottomSheet: {
    source: 'ds-output/components/Overlay.tsx',
    importName: 'BottomSheet',
    id: 'bottom-sheet',
    nodeId: '51:58',
    snippet: () => `<BottomSheet open title="Choose payment method" onClose={() => {}}>Bank account · •••• 4242</BottomSheet>`,
  },
  Tooltip: {
    source: 'ds-output/components/Overlay.tsx',
    importName: 'Tooltip',
    id: 'tooltip',
    nodeId: '52:34',
    snippet: () => `<Tooltip content="Estimated fee: $1.49"><button type="button">Fee info</button></Tooltip>`,
  },
  ConfirmDialog: {
    source: 'ds-output/components/Overlay.tsx',
    importName: 'ConfirmDialog',
    id: 'confirm-dialog',
    nodeId: '24:23',
    snippet: () => `<ConfirmDialog open title="Confirm purchase" message="Buy 0.5 BTC at market price?" onConfirm={() => {}} onCancel={() => {}} />`,
  },
  Dropdown: {
    source: 'ds-output/components/Dropdown.tsx',
    importName: 'Dropdown',
    id: 'dropdown',
    nodeId: '52:42',
    snippet: () => `<Dropdown trigger={<button>Menu</button>} items={[{ label: 'Portfolio', onClick: () => {} }, { label: 'Settings', onClick: () => {} }]} />`,
  },
  Navbar: {
    source: 'ds-output/components/Navbar.tsx',
    importName: 'Navbar',
    id: 'navbar',
    nodeId: '52:49',
    snippet: () => `<Navbar logo="Coinbox" links={[{ label: 'Home', href: '/' }, { label: 'Trade', href: '/trade' }]} ctaLabel="Get started" />`,
  },
  Breadcrumb: {
    source: 'ds-output/components/Navigation.tsx',
    importName: 'Breadcrumb',
    id: 'breadcrumb',
    nodeId: '52:54',
    snippet: () => `<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]} />`,
  },
  SectionHeader: {
    source: 'ds-output/components/Navigation.tsx',
    importName: 'SectionHeader',
    id: 'section-header',
    nodeId: '52:58',
    snippet: () => `<SectionHeader title="Recent activity" actionLabel="View all" onAction={() => {}} />`,
  },
  Pagination: {
    source: 'ds-output/components/Navigation.tsx',
    importName: 'Pagination',
    id: 'pagination',
    nodeId: '52:70',
    snippet: () => `<Pagination page={1} totalPages={5} onPageChange={() => {}} />`,
  },
  Stepper: {
    source: 'ds-output/components/Navigation.tsx',
    importName: 'Stepper',
    id: 'stepper',
    nodeId: '52:83',
    snippet: () => `<Stepper steps={['Details', 'Review', 'Confirm']} currentStep={0} />`,
  },
  Sidebar: {
    source: 'ds-output/components/Navigation.tsx',
    importName: 'Sidebar',
    id: 'sidebar',
    nodeId: '52:93',
    snippet: () => `<Sidebar items={[{ id: 'dash', label: 'Dashboard' }, { id: 'trade', label: 'Trade' }]} activeId="dash" onSelect={() => {}} />`,
  },
  BottomNav: {
    source: 'ds-output/components/Navigation.tsx',
    importName: 'BottomNav',
    id: 'bottom-nav',
    nodeId: '23:47',
    snippet: () => `<BottomNav items={[{ id: 'home', label: 'Home' }, { id: 'portfolio', label: 'Portfolio' }]} activeId="home" onChange={() => {}} />`,
  },
  Tabs: {
    source: 'ds-output/components/Tabs.tsx',
    importName: 'Tabs',
    id: 'tabs',
    nodeId: '52:103',
    snippet: () => `<Tabs items={[{ id: 'overview', label: 'Overview', content: <>...</> }, { id: 'activity', label: 'Activity', content: <>...</> }]} defaultTab="overview" />`,
  },
  Table: {
    source: 'ds-output/components/Table.tsx',
    importName: 'Table',
    id: 'table',
    nodeId: '52:126',
    snippet: () => `<Table columns={[{ key: 'asset', header: 'Asset' }, { key: 'price', header: 'Price' }]} data={[{ id: '1', asset: 'BTC', price: '$67,420' }]} />`,
  },
  Badge: {
    source: 'ds-output/components/Badge.tsx',
    importName: 'Badge',
    id: 'badge',
    nodeId: '14:28',
    variants: { Variant: { Default: 'default', Primary: 'primary', Crypto: 'crypto', Stocks: 'stocks', Positive: 'positive', Negative: 'negative' } },
    snippet: (body) => `<Badge ${body}>Label</Badge>`,
  },
  Chip: {
    source: 'ds-output/components/Chip.tsx',
    importName: 'Chip',
    id: 'chip',
    nodeId: '19:22',
    variants: { Variant: { Default: 'default', Crypto: 'crypto', Stocks: 'stocks', Selected: 'selected' } },
    snippet: (body) => `<Chip ${body}>Bitcoin</Chip>`,
  },
  Tag: {
    source: 'ds-output/components/Chip.tsx',
    importName: 'Tag',
    id: 'tag',
    nodeId: '53:34',
    snippet: () => `<Tag>New</Tag>`,
  },
  FilterChip: {
    source: 'ds-output/components/Chip.tsx',
    importName: 'FilterChip',
    id: 'filter-chip',
    nodeId: '53:37',
    snippet: () => `<FilterChip label="All assets" selected onClick={() => {}} />`,
  },
  Avatar: {
    source: 'ds-output/components/Avatar.tsx',
    importName: 'Avatar',
    id: 'avatar',
    nodeId: '53:40',
    snippet: () => `<Avatar initials="RA" size="m" />`,
  },
  ListCell: {
    source: 'ds-output/components/ListCell.tsx',
    importName: 'ListCell',
    id: 'list-cell',
    nodeId: '22:12',
    variants: { Type: { Default: 'default', Destructive: 'destructive' } },
    snippet: () => `<ListCell title="Bitcoin" subtitle="BTC · $67,420" />`,
  },
  Accordion: {
    source: 'ds-output/components/ListCell.tsx',
    importName: 'Accordion',
    id: 'accordion',
    nodeId: '53:47',
    snippet: () => `<Accordion items={[{ title: 'What is staking?', content: 'Staking lets you earn rewards on eligible assets.' }]} />`,
  },
  Collapsible: {
    source: 'ds-output/components/ListCell.tsx',
    importName: 'Collapsible',
    id: 'collapsible',
    nodeId: '53:52',
    snippet: () => `<Collapsible title="Advanced settings" defaultOpen>Slippage tolerance · Gas priority</Collapsible>`,
  },
  EmptyState: {
    source: 'ds-output/components/ListCell.tsx',
    importName: 'EmptyState',
    id: 'empty-state',
    nodeId: '22:25',
    variants: { Context: { Portfolio: 'portfolio', Transactions: 'transactions' } },
    snippet: () => `<EmptyState title="No transactions yet" description="Your activity will appear here." actionLabel="Explore assets" />`,
  },
  Card: {
    source: 'ds-output/components/Card.tsx',
    importName: 'Card',
    id: 'card',
    nodeId: '15:8',
    variants: { Elevated: { False: 'false', True: 'true' } },
    snippet: (body) => body.includes('elevated') ? `<Card elevated padding="md">Card content</Card>` : `<Card padding="md">Card content</Card>`,
  },
  StatCard: {
    source: 'ds-output/components/StatCard.tsx',
    importName: 'StatCard',
    id: 'stat-card',
    nodeId: '53:57',
    snippet: () => `<StatCard label="24h Volume" value="$2.4B" trend={12.3} trendLabel="vs yesterday" />`,
  },
  PortfolioCard: {
    source: 'ds-output/components/PortfolioCard.tsx',
    importName: 'PortfolioCard',
    id: 'portfolio-card',
    nodeId: '49:2',
    snippet: () => `<PortfolioCard title="Portfolio" totalValue={18432.5} changePercent={5.67} productType="crypto" />`,
  },
  PricingCard: {
    source: 'ds-output/components/Cards.tsx',
    importName: 'PricingCard',
    id: 'pricing-card',
    nodeId: '23:24',
    variants: { Plan: { Basic: 'basic', Pro: 'pro' } },
    snippet: (body) => `<PricingCard plan="${body.match(/plan="([^"]+)"/)?.[1] ?? 'basic'}" price="$0" features={['Trade crypto', 'Basic charts']} />`,
  },
  ChartCard: {
    source: 'ds-output/components/Cards.tsx',
    importName: 'ChartCard',
    id: 'chart-card',
    nodeId: '53:62',
    snippet: () => `<ChartCard title="BTC Price" subtitle="Last 24h" />`,
  },
  MetricTile: {
    source: 'ds-output/components/Cards.tsx',
    importName: 'MetricTile',
    id: 'metric-tile',
    nodeId: '53:66',
    snippet: () => `<MetricTile label="APY" value="4.25%" change={0.5} />`,
  },
  MediaCard: {
    source: 'ds-output/components/Cards.tsx',
    importName: 'MediaCard',
    id: 'media-card',
    nodeId: '53:72',
    snippet: () => `<MediaCard title="Learn about crypto" description="3 min read" actionLabel="Read" onAction={() => {}} />`,
  },
  ActionCard: {
    source: 'ds-output/components/Cards.tsx',
    importName: 'ActionCard',
    id: 'action-card',
    nodeId: '53:79',
    snippet: () => `<ActionCard title="Deposit cash" description="Add funds via bank transfer" primaryAction={{ label: 'Deposit', onClick: () => {} }} />`,
  },
  Display1: { source: 'ds-output/components/Typography.tsx', importName: 'Display1', id: 'display-1', nodeId: '54:33', snippet: () => `<Display1>Build your portfolio</Display1>` },
  Display2: { source: 'ds-output/components/Typography.tsx', importName: 'Display2', id: 'display-2', nodeId: '54:35', snippet: () => `<Display2>Trade with confidence</Display2>` },
  Display3: { source: 'ds-output/components/Typography.tsx', importName: 'Display3', id: 'display-3', nodeId: '54:37', snippet: () => `<Display3>Secure your assets</Display3>` },
  Title1: { source: 'ds-output/components/Typography.tsx', importName: 'Title1', id: 'title-1', nodeId: '54:39', snippet: () => `<Title1>Account overview</Title1>` },
  Title2: { source: 'ds-output/components/Typography.tsx', importName: 'Title2', id: 'title-2', nodeId: '54:41', snippet: () => `<Title2>Recent transactions</Title2>` },
  Title3: { source: 'ds-output/components/Typography.tsx', importName: 'Title3', id: 'title-3', nodeId: '54:43', snippet: () => `<Title3>Payment methods</Title3>` },
  Headline: { source: 'ds-output/components/Typography.tsx', importName: 'Headline', id: 'headline', nodeId: '54:45', snippet: () => `<Headline>Market update</Headline>` },
  Body: { source: 'ds-output/components/Typography.tsx', importName: 'Body', id: 'body', nodeId: '54:47', snippet: () => `<Body>Coinbox helps millions buy, sell, and store crypto.</Body>` },
  Label: { source: 'ds-output/components/Typography.tsx', importName: 'Label', id: 'label', nodeId: '54:49', snippet: () => `<Label>Email address</Label>` },
  Caption: { source: 'ds-output/components/Typography.tsx', importName: 'Caption', id: 'caption', nodeId: '54:51', snippet: () => `<Caption>Last updated 2 min ago</Caption>` },
  Code: { source: 'ds-output/components/Typography.tsx', importName: 'Code', id: 'code', nodeId: '54:53', snippet: () => `<Code>0x71C7656EC7ab88b098defB751B7401B5f6d8976F</Code>` },
  Legal: { source: 'ds-output/components/Typography.tsx', importName: 'Legal', id: 'legal', nodeId: '54:55', snippet: () => `<Legal>Not investment advice. Capital at risk.</Legal>` },
  PriceDisplay: {
    source: 'ds-output/components/PriceDisplay.tsx',
    importName: 'PriceDisplay',
    id: 'price-display',
    nodeId: '55:35',
    snippet: () => `<PriceDisplay value={67420.5} currency="USD" change={1240} changePercent={1.87} />`,
  },
  AssetRow: {
    source: 'ds-output/components/AssetRow.tsx',
    importName: 'AssetRow',
    id: 'asset-row',
    nodeId: '49:10',
    snippet: () => `<AssetRow symbol="BTC" name="Bitcoin" price={67420} changePercent={2.4} type="crypto" />`,
  },
  SegmentedControl: {
    source: 'ds-output/components/Trading.tsx',
    importName: 'SegmentedControl',
    id: 'segmented-control',
    nodeId: '19:33',
    variants: { Side: { Buy: 'buy', Sell: 'sell' } },
    snippet: (body) => `<SegmentedControl options={[{ value: 'buy', label: 'Buy' }, { value: 'sell', label: 'Sell' }]} value="${body.match(/value="([^"]+)"/)?.[1] ?? 'buy'}" onChange={() => {}} />`,
  },
  TradeForm: {
    source: 'ds-output/components/Trading.tsx',
    importName: 'TradeForm',
    id: 'trade-form',
    nodeId: '55:45',
    snippet: () => `<TradeForm asset="BTC" side="buy" amount="" onAmountChange={() => {}} onSubmit={() => {}} />`,
  },
  WalletAddress: {
    source: 'ds-output/components/Trading.tsx',
    importName: 'WalletAddress',
    id: 'wallet-address',
    nodeId: '23:44',
    snippet: () => `<WalletAddress address="0x71C7...8976F" onCopy={() => {}} />`,
  },
  PercentChange: {
    source: 'ds-output/components/Trading.tsx',
    importName: 'PercentChange',
    id: 'percent-change',
    nodeId: '55:38',
    snippet: () => `<PercentChange value={5.67} />`,
  },
  OrderBookRow: {
    source: 'ds-output/components/Crypto.tsx',
    importName: 'OrderBookRow',
    id: 'order-book-row',
    nodeId: '55:50',
    snippet: () => `<OrderBookRow price={67420} amount={0.4521} total={30475} side="bid" />`,
  },
  MarketTicker: {
    source: 'ds-output/components/Crypto.tsx',
    importName: 'MarketTicker',
    id: 'market-ticker',
    nodeId: '55:60',
    snippet: () => `<MarketTicker items={[{ symbol: 'BTC', price: 67420, change: 2.4 }, { symbol: 'ETH', price: 3512, change: -0.8 }]} />`,
  },
  CryptoIcon: {
    source: 'ds-output/components/Crypto.tsx',
    importName: 'CryptoIcon',
    id: 'crypto-icon',
    nodeId: '55:62',
    snippet: () => `<CryptoIcon symbol="BTC" size={32} />`,
  },
  BalanceRow: {
    source: 'ds-output/components/Crypto.tsx',
    importName: 'BalanceRow',
    id: 'balance-row',
    nodeId: '55:66',
    snippet: () => `<BalanceRow label="Available balance" value="$12,458.32" />`,
  },
  TransactionRow: {
    source: 'ds-output/components/Crypto.tsx',
    importName: 'TransactionRow',
    id: 'transaction-row',
    nodeId: '23:43',
    variants: { Type: { Buy: 'buy', Sell: 'sell' } },
    snippet: (body) => `<TransactionRow type="${body.match(/type="([^"]+)"/)?.[1] ?? 'buy'}" asset="BTC" amount="0.5" price={67420} date="Today" />`,
  },
  Hero: {
    source: 'ds-output/components/Hero.tsx',
    importName: 'Hero',
    id: 'hero',
    nodeId: '55:72',
    snippet: () => `<Hero title="Jump start your crypto portfolio" subtitle="Buy, sell, and store hundreds of cryptocurrencies." primaryCta="Get started" />`,
  },
  Carousel: {
    source: 'ds-output/components/Feedback.tsx',
    importName: 'Carousel',
    id: 'carousel',
    nodeId: '55:80',
    snippet: () => `<Carousel items={[<div key="1">Earn 4% APY</div>, <div key="2">Trade stocks</div>]} />`,
  },
};

function nodeIdToUrl(nodeId) {
  const slug = nodeId.replace(':', '-');
  return `https://www.figma.com/design/${FILE_KEY}/Coinbox-Design-System?node-id=${slug}`;
}

function camelCase(name) {
  return name.charAt(0).toLowerCase() + name.slice(1);
}

function generateEnumBlock(variants) {
  const lines = [];
  for (const [propName, mapping] of Object.entries(variants)) {
    const varName = camelCase(propName);
    const entries = Object.entries(mapping)
      .map(([figmaVal, codeVal]) => `    '${figmaVal}': '${codeVal}',`)
      .join('\n');
    lines.push(`const ${varName} = instance.getEnum('${propName}', {\n${entries}\n})`);
  }
  return lines.join('\n\n');
}

function propsToJsx(entry, enumVars) {
  const parts = [];
  if (entry.variants) {
    for (const propName of Object.keys(entry.variants)) {
      const varName = camelCase(propName);
      const codeProp = propName === 'Variant' ? 'variant' : propName === 'State' ? undefined : propName === 'Elevated' ? 'elevated' : propName === 'Type' ? 'type' : propName === 'Plan' ? 'plan' : propName === 'Side' ? 'value' : propName === 'Context' ? 'context' : camelCase(propName);
      if (propName === 'State' && entry.importName === 'Switch') {
        parts.push('checked={state === \'on\'}');
      } else if (propName === 'State' && entry.importName === 'Checkbox') {
        parts.push('checked={state === \'checked\'}');
      } else if (propName === 'State' && entry.importName === 'Input') {
        // handled in snippet
      } else if (propName === 'Elevated') {
        parts.push('${elevated === \'true\' ? \'elevated\' : \'\'}');
      } else if (codeProp) {
        parts.push(`${codeProp}="\${${varName}}"`);
      }
    }
  }
  return parts.join(' ');
}

function generateFile(name, entry) {
  const url = nodeIdToUrl(entry.nodeId);
  const importPath = `@coinbox/components/${path.basename(entry.source, '.tsx')}`;
  const enumBlock = entry.variants ? generateEnumBlock(entry.variants) + '\n\n' : '';

  let propsStr = '';
  if (entry.variants) {
    propsStr = propsToJsx(entry, entry.variants);
  }

  const snippetFactory = entry.snippet || ((body) => `<${entry.importName} ${body} />`);
  const rawSnippet = snippetFactory(propsStr);

  // Build example with template interpolation for variant props
  let exampleInner = rawSnippet;
  if (entry.variants) {
    for (const propName of Object.keys(entry.variants)) {
      const varName = camelCase(propName);
      if (propName === 'Variant') {
        exampleInner = exampleInner.replace(/variant="[^"]*"/, 'variant="${variant}"');
      } else if (propName === 'State' && entry.importName === 'Switch') {
        exampleInner = exampleInner.replace(/checked=\{[^}]+\}/, 'checked={state === \'on\'}');
      } else if (propName === 'State' && entry.importName === 'Checkbox') {
        exampleInner = exampleInner.replace(/checked=\{[^}]+\}/, 'checked={state === \'checked\'}');
      } else if (propName === 'Type') {
        exampleInner = exampleInner.replace(/type="[^"]*"/, 'type="${type}"');
      } else if (propName === 'Plan') {
        exampleInner = exampleInner.replace(/plan="[^"]*"/, 'plan="${plan}"');
      } else if (propName === 'Side') {
        exampleInner = exampleInner.replace(/value="[^"]*"/, 'value="${side}"');
      } else if (propName === 'Context') {
        exampleInner = exampleInner.replace(/context="[^"]*"/, '');
      } else if (propName === 'Elevated') {
        exampleInner = exampleInner.includes('elevated') ? '${elevated === \'true\' ? `<Card elevated padding="md">Card content</Card>` : `<Card padding="md">Card content</Card>`}' : exampleInner;
      }
    }
  }

  // Alert/Banner use variant in snippet
  if (entry.importName === 'Alert') {
    exampleInner = '<Alert variant="${variant}" title="Notice">Your changes have been saved.</Alert>';
  }
  if (entry.importName === 'Banner') {
    exampleInner = '<Banner variant="${variant}" message="Verify your identity to continue." onDismiss={() => {}} />';
  }
  if (entry.importName === 'Button') {
    exampleInner = '<Button variant="${variant}">Primary</Button>';
  }
  if (entry.importName === 'IconButton') {
    exampleInner = '<IconButton variant="${variant}" icon="★" label="Action" />';
  }
  if (entry.importName === 'Link') {
    exampleInner = '<Link variant="${variant}" href="#">Learn more</Link>';
  }
  if (entry.importName === 'Badge') {
    exampleInner = '<Badge variant="${variant}">Label</Badge>';
  }
  if (entry.importName === 'Chip') {
    exampleInner = '<Chip variant="${variant}">Bitcoin</Chip>';
  }
  if (entry.importName === 'SegmentedControl') {
    exampleInner = '<SegmentedControl options={[{ value: \'buy\', label: \'Buy\' }, { value: \'sell\', label: \'Sell\' }]} value="${side}" onChange={() => {}} />';
  }
  if (entry.importName === 'TransactionRow') {
    exampleInner = '<TransactionRow type="${type}" asset="BTC" amount="0.5" price={67420} date="Today" />';
  }
  if (entry.importName === 'PricingCard') {
    exampleInner = '<PricingCard plan="${plan}" price="$0" features={[\'Trade crypto\', \'Basic charts\']} />';
  }
  if (entry.importName === 'Switch') {
    exampleInner = '<Switch checked={state === \'on\'} label="Notifications" onChange={() => {}} />';
  }
  if (entry.importName === 'Checkbox') {
    exampleInner = '<Checkbox checked={state === \'checked\'} label="I agree to the terms" onChange={() => {}} />';
  }
  if (entry.importName === 'Card') {
    exampleInner = '${elevated === \'true\' ? `<Card elevated padding="md">Card content</Card>` : `<Card padding="md">Card content</Card>`}';
  }
  if (entry.importName === 'Input') {
    exampleInner = '${state === \'error\' ? `<Input label="Email" placeholder="you@example.com" error="Invalid email" fullWidth />` : `<Input label="Email" placeholder="you@example.com" fullWidth />`}';
  }

  if (entry.importName === 'ListCell') {
    exampleInner = '${type === \'destructive\' ? `<ListCell destructive title="Bitcoin" subtitle="BTC · $67,420" />` : `<ListCell title="Bitcoin" subtitle="BTC · $67,420" />`}';
  }

  return `// url=${url}
// source=${entry.source}
// component=${entry.importName}
import figma from 'figma'

const instance = figma.selectedInstance

${enumBlock}export default {
  example: figma.code\`${exampleInner}\`,
  imports: ['import { ${entry.importName} } from "${importPath}"'],
  id: '${entry.id}',
  metadata: {
    nestable: true,
  },
}
`;
}

let count = 0;
for (const [name, entry] of Object.entries(REGISTRY)) {
  const outPath = path.join(COMPONENTS_DIR, `${name}.figma.ts`);
  fs.writeFileSync(outPath, generateFile(name, entry));
  count++;
}

// Write manifest for reference
const manifest = {
  fileKey: FILE_KEY,
  generatedAt: new Date().toISOString(),
  count,
  components: Object.fromEntries(
    Object.entries(REGISTRY).map(([name, e]) => [name, { nodeId: e.nodeId, url: nodeIdToUrl(e.nodeId), source: e.source, id: e.id }])
  ),
};

fs.writeFileSync(
  path.join(__dirname, '..', 'ds-output', 'code-connect-manifest.json'),
  JSON.stringify(manifest, null, 2)
);

console.log(`[coinbox-ds] Generated ${count} Code Connect template files (.figma.ts)`);
