// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=19-22
// source=ds-output/components/Chip.tsx
// component=Chip
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Default': 'default',
    'Crypto': 'crypto',
    'Stocks': 'stocks',
    'Selected': 'selected',
})

export default {
  example: figma.code`<Chip variant="${variant}">Bitcoin</Chip>`,
  imports: ['import { Chip } from "@coinbox/components/Chip"'],
  id: 'chip',
  metadata: {
    nestable: true,
  },
}
