// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=22-12
// source=ds-output/components/ListCell.tsx
// component=ListCell
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('Type', {
    'Default': 'default',
    'Destructive': 'destructive',
})

export default {
  example: figma.code`${type === 'destructive' ? `<ListCell destructive title="Bitcoin" subtitle="BTC · $67,420" />` : `<ListCell title="Bitcoin" subtitle="BTC · $67,420" />`}`,
  imports: ['import { ListCell } from "@coinbox/components/ListCell"'],
  id: 'list-cell',
  metadata: {
    nestable: true,
  },
}
