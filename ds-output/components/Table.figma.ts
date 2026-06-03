// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-126
// source=ds-output/components/Table.tsx
// component=Table
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Table columns={[{ key: 'asset', header: 'Asset' }, { key: 'price', header: 'Price' }]} data={[{ id: '1', asset: 'BTC', price: '$67,420' }]} />`,
  imports: ['import { Table } from "@coinbox/components/Table"'],
  id: 'table',
  metadata: {
    nestable: true,
  },
}
