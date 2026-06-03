#!/usr/bin/env node
/**
 * Builds a standalone HTML showcase for Coinbox Design System
 */
const fs = require('fs');
const path = require('path');

const tokensPath = process.argv.includes('--tokens')
  ? process.argv[process.argv.indexOf('--tokens') + 1]
  : path.join(__dirname, '..', 'ds-output', 'tokens', 'tokens.json');
const outDir = process.argv.includes('--output')
  ? process.argv[process.argv.indexOf('--output') + 1]
  : path.join(__dirname, '..', 'ds-output', 'showcase');

const t = JSON.parse(fs.readFileSync(tokensPath, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });

const c = t.colors.light;
const crypto = t.productThemes.crypto.light;
const stocks = t.productThemes.stocks.light;

function swatch(name, color) {
  return `<div class="swatch"><div class="swatch-color" style="background:${color}"></div><span class="swatch-name">${name}</span><code>${color}</code></div>`;
}

function spectrumRow(hue, steps) {
  return steps.map((s) => {
    const v = t.spectrum.light[`${hue}${s}`];
    return `<div class="spectrum-step" style="background:rgb(${v})" title="${hue}${s}"></div>`;
  }).join('');
}

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Coinbox Design System</title>
<link rel="stylesheet" href="../fonts/fonts.css">
<link rel="stylesheet" href="../styles/globals.css">
<style>
  :root {
    --color-bg: ${c.bg}; --color-fg: ${c.fg}; --color-fgMuted: ${c.fgMuted};
    --color-bgPrimary: ${c.bgPrimary}; --color-bgPrimaryWash: ${c.bgPrimaryWash};
    --color-bgSecondary: ${c.bgSecondary}; --color-bgLine: ${c.bgLine};
    --color-fgPrimary: ${c.fgPrimary}; --color-fgPositive: ${c.fgPositive};
    --color-fgNegative: ${c.fgNegative}; --color-bgPositiveWash: ${c.bgPositiveWash};
    --color-bgNegativeWash: ${c.bgNegativeWash}; --color-bgElevation1: ${c.bgElevation1};
    --color-accentSubtleBlue: ${c.accentSubtleBlue}; --color-accentBoldBlue: ${c.accentBoldBlue};
    --color-accentSubtleGreen: ${c.accentSubtleGreen}; --color-accentBoldGreen: ${c.accentBoldGreen};
    --shadow-elevation1: ${t.shadows.elevation1}; --shadow-elevation2: ${t.shadows.elevation2};
    --fontSize-display3: ${t.typography.fontSize.display3}; --fontSize-title1: ${t.typography.fontSize.title1};
    --fontSize-body: ${t.typography.fontSize.body}; --fontSize-label1: ${t.typography.fontSize.label1};
    --fontSize-caption: ${t.typography.fontSize.caption};
    --space-1: 8px; --space-2: 16px; --space-3: 24px; --space-4: 32px;
    --borderRadius-200: 8px; --borderRadius-300: 12px; --borderRadius-1000: 100000px;
  }
  body { font-family: var(--defaultFont-sans); background: var(--color-bg); color: var(--color-fg); }
  .nav { display:flex; align-items:center; justify-content:space-between; padding:16px 32px; border-bottom:1px solid var(--color-bgLine); position:sticky; top:0; background:var(--color-bg); z-index:10; }
  .nav-logo { font-weight:600; color:var(--color-fgPrimary); font-size:18px; }
  .nav-links { display:flex; gap:24px; }
  .nav-links a { color:var(--color-fgMuted); text-decoration:none; font-size:14px; }
  .container { max-width:1200px; margin:0 auto; padding:48px 32px; }
  section { margin-bottom:64px; }
  h1 { font-size:var(--fontSize-display3); font-weight:400; margin:0 0 8px; }
  h2 { font-size:var(--fontSize-title1); font-weight:600; margin:0 0 24px; border-bottom:1px solid var(--color-bgLine); padding-bottom:12px; }
  h3 { font-size:18px; font-weight:600; margin:24px 0 12px; }
  .subtitle { color:var(--color-fgMuted); margin-bottom:32px; }
  .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(140px,1fr)); gap:12px; }
  .swatch { border:1px solid var(--color-bgLine); border-radius:8px; overflow:hidden; }
  .swatch-color { height:64px; }
  .swatch-name { display:block; padding:8px; font-size:13px; font-weight:600; }
  .swatch code { display:block; padding:0 8px 8px; font-size:11px; color:var(--color-fgMuted); }
  .spectrum { display:flex; border-radius:8px; overflow:hidden; height:48px; margin-bottom:16px; }
  .spectrum-step { flex:1; }
  .type-row { margin-bottom:16px; padding-bottom:16px; border-bottom:1px solid var(--color-bgLine); }
  .type-label { font-size:12px; color:var(--color-fgMuted); margin-bottom:4px; }
  .spacing-row { display:flex; align-items:flex-end; gap:16px; flex-wrap:wrap; }
  .spacing-block { background:var(--color-bgPrimaryWash); border:1px dashed var(--color-fgPrimary); display:flex; align-items:center; justify-content:center; font-size:12px; color:var(--color-fgPrimary); }
  .btn { display:inline-flex; align-items:center; padding:12px 24px; border-radius:12px; font-size:14px; font-weight:600; cursor:pointer; border:none; font-family:inherit; }
  .btn-primary { background:var(--color-bgPrimary); color:#fff; }
  .btn-secondary { background:var(--color-bgSecondary); color:var(--color-fg); border:1px solid var(--color-bgLine); }
  .btn-ghost { background:transparent; color:var(--color-fgPrimary); }
  .btn-destructive { background:#cf202f; color:#fff; }
  .btn-positive { background:#098551; color:#fff; }
  .btn-row { display:flex; gap:12px; flex-wrap:wrap; align-items:center; }
  .card { background:var(--color-bgElevation1); border:1px solid var(--color-bgLine); border-radius:12px; padding:24px; box-shadow:var(--shadow-elevation1); }
  .badge { display:inline-flex; padding:4px 12px; border-radius:100000px; font-size:13px; font-weight:400; margin-right:8px; margin-bottom:8px; }
  .badge-default { background:var(--color-bgSecondary); }
  .badge-primary { background:var(--color-bgPrimaryWash); color:var(--color-fgPrimary); }
  .badge-crypto { background:${crypto.accentSubtleBlue}; color:${crypto.accentBoldBlue}; }
  .badge-stocks { background:${stocks.accentSubtleGreen}; color:${stocks.accentBoldGreen}; }
  .badge-positive { background:var(--color-bgPositiveWash); color:var(--color-fgPositive); }
  .badge-negative { background:var(--color-bgNegativeWash); color:var(--color-fgNegative); }
  .input { padding:12px 16px; border-radius:8px; border:1px solid var(--color-bgLine); font-size:16px; width:100%; max-width:320px; font-family:inherit; }
  .alert { padding:12px 16px; border-radius:8px; margin-bottom:12px; font-size:16px; }
  .alert-info { background:var(--color-bgPrimaryWash); color:var(--color-fgPrimary); border:1px solid #73a2ff; }
  .alert-success { background:var(--color-bgPositiveWash); color:var(--color-fgPositive); border:1px solid var(--color-fgPositive); }
  .theme-compare { display:grid; grid-template-columns:1fr 1fr; gap:24px; }
  .theme-panel { border-radius:12px; padding:24px; border:1px solid var(--color-bgLine); }
  .theme-panel.crypto { background:${crypto.bgPrimaryWash}; border-color:${crypto.accentBoldBlue}; }
  .theme-panel.stocks { background:${stocks.bgPrimaryWash}; border-color:${stocks.accentBoldGreen}; }
  .asset-row { display:flex; justify-content:space-between; align-items:center; padding:16px; border-radius:8px; border:1px solid var(--color-bgLine); margin-bottom:8px; }
  .asset-symbol { font-weight:600; }
  .price-up { color:var(--color-fgPositive); font-family:var(--defaultFont-mono); }
  .price-down { color:var(--color-fgNegative); font-family:var(--defaultFont-mono); }
  table { width:100%; border-collapse:collapse; border:1px solid var(--color-bgLine); border-radius:8px; overflow:hidden; }
  th { background:var(--color-bgSecondary); text-align:left; padding:12px 16px; font-size:14px; color:var(--color-fgMuted); }
  td { padding:12px 16px; border-top:1px solid var(--color-bgLine); }
  .hero { text-align:center; padding:80px 32px; background:linear-gradient(180deg, var(--color-bgPrimaryWash) 0%, var(--color-bg) 60%); }
  .hero h1 { font-size:2.5rem; }
  .stat-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:16px; }
  .stat-card { padding:16px; border:1px solid var(--color-bgLine); border-radius:12px; }
  .stat-label { font-size:13px; color:var(--color-fgMuted); text-transform:uppercase; }
  .stat-value { font-size:20px; font-weight:600; font-family:var(--defaultFont-mono); margin-top:4px; }
  @media(max-width:768px) { .theme-compare,.stat-grid { grid-template-columns:1fr; } }
</style>
</head>
<body>
<nav class="nav">
  <div class="nav-logo">Coinbox DS</div>
  <div class="nav-links">
    <a href="#colors">Colors</a>
    <a href="#typography">Typography</a>
    <a href="#components">Components</a>
    <a href="#crypto">Crypto Theme</a>
    <a href="#stocks">Stocks Theme</a>
  </div>
  <button class="btn btn-primary" style="padding:8px 16px;font-size:14px">Get started</button>
</nav>

<div class="hero">
  <h1>The crypto & stocks design system</h1>
  <p class="subtitle">Built from Coinbase CDS tokens · React components · Figma-ready variables</p>
  <div class="btn-row" style="justify-content:center;margin-top:24px">
    <button class="btn btn-primary">Start trading</button>
    <button class="btn btn-secondary">View docs</button>
  </div>
</div>

<div class="container">
  <section id="colors">
    <h2>Color System</h2>
    <p class="subtitle">Semantic colors from Coinbase CDS defaultTheme</p>
    <div class="grid">
      ${swatch('bgPrimary', c.bgPrimary)}
      ${swatch('fg', c.fg)}
      ${swatch('fgMuted', c.fgMuted)}
      ${swatch('bgSecondary', c.bgSecondary)}
      ${swatch('fgPositive', c.fgPositive)}
      ${swatch('fgNegative', c.fgNegative)}
      ${swatch('bgPrimaryWash', c.bgPrimaryWash)}
      ${swatch('bgPositiveWash', c.bgPositiveWash)}
    </div>
    <h3>Blue Spectrum (Crypto accent)</h3>
    <div class="spectrum">${spectrumRow('blue', [0,10,20,30,40,50,60,70,80,90,100])}</div>
    <h3>Green Spectrum (Stocks accent)</h3>
    <div class="spectrum">${spectrumRow('green', [0,10,20,30,40,50,60,70,80,90,100])}</div>
  </section>

  <section id="typography">
    <h2>Typography</h2>
    ${Object.entries(t.typography.fontSize).map(([name, size]) => `
    <div class="type-row">
      <div class="type-label">${name} · ${size} · weight ${t.typography.fontWeight[name]}</div>
      <div style="font-size:${size};font-weight:${t.typography.fontWeight[name]};line-height:${t.typography.lineHeight[name]}">${name === 'caption' ? 'CAPTION TEXT' : 'The quick brown fox jumps over the lazy dog'}</div>
    </div>`).join('')}
  </section>

  <section>
    <h2>Spacing Scale</h2>
    <div class="spacing-row">
      ${Object.entries(t.spacing).filter(([k]) => Number(k) <= 4 || ['0.5','1','1.5','2'].includes(k)).map(([k,v]) => `
      <div><div class="spacing-block" style="width:${v}px;height:${v}px">${k}</div><div style="font-size:11px;text-align:center;margin-top:4px">${v}px</div></div>`).join('')}
    </div>
  </section>

  <section id="components">
    <h2>Components</h2>
    <h3>Buttons</h3>
    <div class="btn-row">
      <button class="btn btn-primary">Primary</button>
      <button class="btn btn-secondary">Secondary</button>
      <button class="btn btn-ghost">Ghost</button>
      <button class="btn btn-destructive">Destructive</button>
      <button class="btn btn-positive">Positive</button>
    </div>
    <h3>Badges</h3>
    <span class="badge badge-default">Default</span>
    <span class="badge badge-primary">Primary</span>
    <span class="badge badge-crypto">Crypto</span>
    <span class="badge badge-stocks">Stocks</span>
    <span class="badge badge-positive">+12.4%</span>
    <span class="badge badge-negative">-3.2%</span>
    <h3>Inputs</h3>
    <input class="input" placeholder="Email address" type="email">
    <h3>Alerts</h3>
    <div class="alert alert-info">Your wallet is connected and ready to trade.</div>
    <div class="alert alert-success">Order filled successfully.</div>
    <h3>Cards & Stats</h3>
    <div class="stat-grid">
      <div class="stat-card"><div class="stat-label">Portfolio</div><div class="stat-value">$24,891.32</div></div>
      <div class="stat-card"><div class="stat-label">24h Change</div><div class="stat-value price-up">+4.28%</div></div>
      <div class="stat-card"><div class="stat-label">BTC Balance</div><div class="stat-value">0.8421</div></div>
      <div class="stat-card"><div class="stat-label">Components</div><div class="stat-value">78</div></div>
    </div>
    <h3>Asset Table</h3>
    <table>
      <thead><tr><th>Asset</th><th>Price</th><th>24h</th><th>Type</th></tr></thead>
      <tbody>
        <tr><td><strong>BTC</strong> Bitcoin</td><td style="font-family:var(--defaultFont-mono)">$67,432.10</td><td class="price-up">+2.14%</td><td><span class="badge badge-crypto">crypto</span></td></tr>
        <tr><td><strong>ETH</strong> Ethereum</td><td style="font-family:var(--defaultFont-mono)">$3,521.88</td><td class="price-down">-0.87%</td><td><span class="badge badge-crypto">crypto</span></td></tr>
        <tr><td><strong>AAPL</strong> Apple Inc.</td><td style="font-family:var(--defaultFont-mono)">$198.42</td><td class="price-up">+1.03%</td><td><span class="badge badge-stocks">stocks</span></td></tr>
      </tbody>
    </table>
  </section>

  <section id="crypto">
    <h2>Crypto Product Theme</h2>
    <p class="subtitle">Blue-shaded extended collection for crypto trading surfaces</p>
    <div class="theme-panel crypto">
      <h3 style="color:${crypto.accentBoldBlue};margin-top:0">Crypto Portfolio</h3>
      <div style="font-size:2rem;font-weight:600;font-family:var(--defaultFont-mono)">$18,432.50</div>
      <div class="price-up">+5.67% today</div>
      <div class="asset-row" style="margin-top:16px;background:#fff">
        <div><span class="asset-symbol">BTC</span> <span style="color:var(--color-fgMuted)">Bitcoin</span></div>
        <div><span style="font-family:var(--defaultFont-mono)">$67,432</span> <span class="price-up">+2.1%</span></div>
      </div>
    </div>
  </section>

  <section id="stocks">
    <h2>Stocks Product Theme</h2>
    <p class="subtitle">Green-shaded extended collection for equities & ETFs</p>
    <div class="theme-panel stocks">
      <h3 style="color:${stocks.accentBoldGreen};margin-top:0">Equities Portfolio</h3>
      <div style="font-size:2rem;font-weight:600;font-family:var(--defaultFont-mono)">$6,458.82</div>
      <div class="price-up">+1.24% today</div>
      <div class="asset-row" style="margin-top:16px;background:#fff">
        <div><span class="asset-symbol">AAPL</span> <span style="color:var(--color-fgMuted)">Apple Inc.</span></div>
        <div><span style="font-family:var(--defaultFont-mono)">$198.42</span> <span class="price-up">+1.0%</span></div>
      </div>
    </div>
  </section>
</div>

<footer style="text-align:center;padding:48px;color:var(--color-fgMuted);font-size:13px;border-top:1px solid var(--color-bgLine)">
  Coinbox Design System · Tokens from <a href="https://github.com/coinbase/cds" style="color:var(--color-fgPrimary)">Coinbase CDS</a> · ${t.meta.extractedAt.split('T')[0]}
</footer>
</body>
</html>`;

fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('[coinbox-ds] showcase written to', path.join(outDir, 'index.html'));
