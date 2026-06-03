#!/usr/bin/env node
/** Regenerates figma-import.json with extended collections structure */
const fs = require('fs');
const path = require('path');

const components = [
  'Button', 'IconButton', 'Link', 'Input', 'TextArea', 'PinInput', 'SearchBar', 'Slider', 'RadioGroup',
  'Switch', 'Checkbox', 'Select', 'Alert', 'Banner', 'Toast', 'Snackbar', 'Spinner', 'Skeleton', 'ProgressBar',
  'Modal', 'Drawer', 'BottomSheet', 'Tooltip', 'ConfirmDialog', 'Dropdown', 'Navbar', 'Breadcrumb',
  'SectionHeader', 'Pagination', 'Stepper', 'Sidebar', 'BottomNav', 'Tabs', 'Table', 'Badge', 'Chip', 'Tag',
  'FilterChip', 'Avatar', 'ListCell', 'Accordion', 'Collapsible', 'EmptyState', 'Card', 'StatCard',
  'PortfolioCard', 'PricingCard', 'ChartCard', 'MetricTile', 'MediaCard', 'ActionCard',
  'Display1', 'Display2', 'Display3', 'Title1', 'Title2', 'Title3', 'Headline', 'Body', 'Label', 'Caption', 'Code', 'Legal',
  'PriceDisplay', 'AssetRow', 'SegmentedControl', 'TradeForm', 'WalletAddress', 'PercentChange',
  'OrderBookRow', 'MarketTicker', 'CryptoIcon', 'BalanceRow', 'TransactionRow', 'Hero', 'Carousel', 'Coachmark', 'NotificationBell',
];

const tokens = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'ds-output', 'tokens', 'tokens.json'), 'utf8'));

const figmaImport = {
  meta: {
    name: 'Coinbox Design System',
    componentCount: components.length,
    source: tokens.meta.source,
    generatedAt: new Date().toISOString(),
  },
  figmaVariableArchitecture: {
    description: 'Uses Figma Extended Collections — base + product extensions, not separate mode collections',
    collections: [
      {
        name: 'Brand Tokens',
        type: 'base',
        modes: ['Light', 'Dark'],
        contains: ['spectrum/*', 'semantic/*', 'spacing/*', 'radius/*', 'borderWidth/*'],
      },
      {
        name: 'Crypto',
        type: 'extended',
        extends: 'Brand Tokens',
        modes: ['Light', 'Dark'],
        description: 'Blue-shaded overrides for crypto trading surfaces',
        overriddenVariables: [
          'semantic/fgPrimary', 'semantic/bgPrimary', 'semantic/bgPrimaryWash',
          'semantic/bgLinePrimary', 'semantic/bgLinePrimarySubtle',
          'semantic/accentSubtleBlue', 'semantic/accentBoldBlue',
          'semantic/chartLine', 'semantic/chartFill',
        ],
        usage: 'Set frame explicit mode: Crypto + Light/Dark. Components bind to semantic/* — overrides resolve automatically.',
      },
      {
        name: 'Stocks',
        type: 'extended',
        extends: 'Brand Tokens',
        modes: ['Light', 'Dark'],
        description: 'Green-shaded overrides for equities and ETFs',
        overriddenVariables: [
          'semantic/fgPrimary', 'semantic/bgPrimary', 'semantic/bgPrimaryWash',
          'semantic/bgLinePrimary', 'semantic/bgLinePrimarySubtle',
          'semantic/accentSubtleGreen', 'semantic/accentBoldGreen',
          'semantic/accentSubtleBlue', 'semantic/accentBoldBlue',
          'semantic/chartLine', 'semantic/chartFill',
        ],
        usage: 'Set frame explicit mode: Stocks + Light/Dark. Same semantic/* bindings as Crypto.',
      },
    ],
    reactMapping: {
      'ThemeProvider theme={defaultTheme}': 'Brand Tokens only',
      'ThemeProvider theme={cryptoTheme}': 'Equivalent to Crypto extended collection',
      'ThemeProvider theme={stocksTheme}': 'Equivalent to Stocks extended collection',
    },
  },
  components,
};

fs.writeFileSync(path.join(__dirname, '..', 'ds-output', 'figma-import.json'), JSON.stringify(figmaImport, null, 2));
console.log('[coinbox-ds] figma-import.json updated with extended collections architecture');
