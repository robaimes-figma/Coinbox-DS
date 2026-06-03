// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-52
// source=ds-output/components/ListCell.tsx
// component=Collapsible
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Collapsible title="Advanced settings" defaultOpen>Slippage tolerance · Gas priority</Collapsible>`,
  imports: ['import { Collapsible } from "@coinbox/components/ListCell"'],
  id: 'collapsible',
  metadata: {
    nestable: true,
  },
}
