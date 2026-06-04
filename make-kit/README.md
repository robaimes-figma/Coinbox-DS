# Figma Make Kit — Context Files

Add these markdown files to your [Figma Make kit](https://developers.figma.com/docs/code/bring-your-design-system-package/) alongside `@devmaprivate/coinbox-ds`.

| File | Purpose |
|------|---------|
| [`guidelines.md`](./guidelines.md) | Design intent, layout patterns, do's and don'ts |
| [`components.md`](./components.md) | Full component catalog with variants and usage |
| [`styles.md`](./styles.md) | Typography, spacing, elevation, product themes |
| [`slots.md`](./slots.md) | FormPanel slots example for Figma native slots |

Also install the package in your Make kit `package.json`:

```json
{
  "dependencies": {
    "@devmaprivate/coinbox-ds": "^1.0.0"
  }
}
```

Start with `guidelines.md` — Figma Make reads kit guidelines to steer generation toward Coinbase-correct patterns.
