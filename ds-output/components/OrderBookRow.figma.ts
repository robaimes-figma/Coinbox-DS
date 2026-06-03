// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-50
// source=ds-output/components/Crypto.tsx
// component=OrderBookRow
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<OrderBookRow price={67420} amount={0.4521} total={30475} side="bid" />`,
  imports: ['import { OrderBookRow } from "@coinbox/components/Crypto"'],
  id: 'order-book-row',
  metadata: {
    nestable: true,
  },
}
