// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-35
// source=ds-output/components/PriceDisplay.tsx
// component=PriceDisplay
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<PriceDisplay value={67420.5} currency="USD" change={1240} changePercent={1.87} />`,
  imports: ['import { PriceDisplay } from "@coinbox/components/PriceDisplay"'],
  id: 'price-display',
  metadata: {
    nestable: true,
  },
}
