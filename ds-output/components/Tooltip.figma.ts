// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-34
// source=ds-output/components/Overlay.tsx
// component=Tooltip
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Tooltip content="Estimated fee: $1.49"><button type="button">Fee info</button></Tooltip>`,
  imports: ['import { Tooltip } from "@coinbox/components/Overlay"'],
  id: 'tooltip',
  metadata: {
    nestable: true,
  },
}
