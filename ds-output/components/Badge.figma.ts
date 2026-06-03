// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=14-28
// source=ds-output/components/Badge.tsx
// component=Badge
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Default': 'default',
    'Primary': 'primary',
    'Crypto': 'crypto',
    'Stocks': 'stocks',
    'Positive': 'positive',
    'Negative': 'negative',
})

export default {
  example: figma.code`<Badge variant="${variant}">Label</Badge>`,
  imports: ['import { Badge } from "@coinbox/components/Badge"'],
  id: 'badge',
  metadata: {
    nestable: true,
  },
}
