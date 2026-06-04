# FormPanel — Figma Slots Example

`FormPanel` demonstrates [Figma native slots](https://help.figma.com/hc/en-us/articles/38231200344599-Use-slots-to-build-flexible-components-in-Figma) — the pattern Figma recommends for compositional forms where field count and types vary without creating dozens of variants.

## Why this component?

From Figma's slots documentation, ideal use cases include:

- **Repeating elements** — forms with varying numbers of inputs
- **Freeform layouts** — rearrange fields without detaching
- **Code parity** — maps to React `children` + `actions` props (like `{children}` slots)

`FormPanel` is intentionally **not** a variant set (`Fields=2`, `Fields=3`, etc.). Instead, designers drop any approved form control into the **Fields** slot.

## Figma structure

```
FormPanel (Component)
├── Header (fixed)
│   ├── Title       "Send crypto"
│   └── Description "Enter recipient and amount."
├── Fields (SLOT — vertical auto-layout)
│   └── [Input, Select, TextArea, Switch, PinInput, …]
└── Actions (SLOT — horizontal auto-layout)
    └── [Button secondary, Button primary, …]
```

### Slot settings (recommended)

| Slot | Layout | Min layers | Preferred instances |
|------|--------|------------|---------------------|
| **Fields** | Vertical, gap 16 | 1 | Input, TextArea, Select, Switch, Checkbox, PinInput, SearchBar |
| **Actions** | Horizontal, gap 8, right-aligned | 1 | Button (secondary + primary pair) |

Enable **Only allow preferred instances** on Fields if you want strict design-system adherence.

## React usage

```tsx
import { FormPanel, Input, Button, Select } from '@devmaprivate/coinbox-ds';

<FormPanel
  title="Withdraw funds"
  description="Funds arrive in 1–3 business days."
  actions={
    <>
      <Button variant="secondary">Cancel</Button>
      <Button>Withdraw</Button>
    </>
  }
>
  <Select label="Account" options={['Checking •••4521', 'Savings •••8832']} />
  <Input label="Amount" type="number" fullWidth />
</FormPanel>
```

## Example compositions

### Crypto send (2 fields)
Title + Address input + Amount input + Cancel/Continue

### KYC onboarding (4+ fields)
Title + Name + Email + PinInput + Checkbox + Submit

### Settings (mixed controls)
Title + Switch rows + Select + Save ghost button in Actions

## Do not

- Detach the instance to add fields — use the Fields slot
- Create `FormPanel/Fields=3` variants — use slots instead
- Put the title inside the slot — header is fixed on the main component
- Use raw `<div>` inputs — only design-system form components in Fields

## Related

- `components.md` — Input, Select, Button APIs
- `guidelines.md` — form layout spacing (gap `2` = 16px between fields)
