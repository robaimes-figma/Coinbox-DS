// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=24-31
// source=ds-output/components/Feedback.tsx
// component=Snackbar
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Snackbar open message="Order placed successfully" onDismiss={() => {}} />`,
  imports: ['import { Snackbar } from "@coinbox/components/Feedback"'],
  id: 'snackbar',
  metadata: {
    nestable: true,
  },
}
