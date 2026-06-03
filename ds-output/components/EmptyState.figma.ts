// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=22-25
// source=ds-output/components/ListCell.tsx
// component=EmptyState
import figma from 'figma'

const instance = figma.selectedInstance

const context = instance.getEnum('Context', {
    'Portfolio': 'portfolio',
    'Transactions': 'transactions',
})

export default {
  example: figma.code`<EmptyState title="No transactions yet" description="Your activity will appear here." actionLabel="Explore assets" />`,
  imports: ['import { EmptyState } from "@coinbox/components/ListCell"'],
  id: 'empty-state',
  metadata: {
    nestable: true,
  },
}
