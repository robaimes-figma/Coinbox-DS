// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-79
// source=ds-output/components/Cards.tsx
// component=ActionCard
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<ActionCard title="Deposit cash" description="Add funds via bank transfer" primaryAction={{ label: 'Deposit', onClick: () => {} }} />`,
  imports: ['import { ActionCard } from "@coinbox/components/Cards"'],
  id: 'action-card',
  metadata: {
    nestable: true,
  },
}
