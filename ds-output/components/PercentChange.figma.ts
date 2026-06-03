// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-38
// source=ds-output/components/Trading.tsx
// component=PercentChange
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<PercentChange value={5.67} />`,
  imports: ['import { PercentChange } from "@coinbox/components/Trading"'],
  id: 'percent-change',
  metadata: {
    nestable: true,
  },
}
