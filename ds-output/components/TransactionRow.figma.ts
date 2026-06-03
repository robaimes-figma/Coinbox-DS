// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=23-43
// source=ds-output/components/Crypto.tsx
// component=TransactionRow
import figma from 'figma'

const instance = figma.selectedInstance

const type = instance.getEnum('Type', {
    'Buy': 'buy',
    'Sell': 'sell',
})

export default {
  example: figma.code`<TransactionRow type="${type}" asset="BTC" amount="0.5" price={67420} date="Today" />`,
  imports: ['import { TransactionRow } from "@coinbox/components/Crypto"'],
  id: 'transaction-row',
  metadata: {
    nestable: true,
  },
}
