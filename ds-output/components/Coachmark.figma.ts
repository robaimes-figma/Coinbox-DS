// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-84
// source=ds-output/components/Feedback.tsx
// component=Coachmark
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Coachmark title="New: Recurring buys" description="Set up automatic purchases weekly or monthly." />`,
  imports: ['import { Coachmark } from "@coinbox/components/Feedback"'],
  id: 'coachmark',
  metadata: {
    nestable: true,
  },
}
