// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-83
// source=ds-output/components/Navigation.tsx
// component=Stepper
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Stepper steps={['Details', 'Review', 'Confirm']} currentStep={0} />`,
  imports: ['import { Stepper } from "@coinbox/components/Navigation"'],
  id: 'stepper',
  metadata: {
    nestable: true,
  },
}
