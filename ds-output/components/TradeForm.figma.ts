// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-45
// source=ds-output/components/Trading.tsx
// component=TradeForm
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<TradeForm asset="BTC" side="buy" amount="" onAmountChange={() => {}} onSubmit={() => {}} />`,
  imports: ['import { TradeForm } from "@coinbox/components/Trading"'],
  id: 'trade-form',
  metadata: {
    nestable: true,
  },
}
