// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=50-41
// source=ds-output/components/PinInput.tsx
// component=PinInput
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<PinInput length={4} onComplete={(code) => console.log(code)} />`,
  imports: ['import { PinInput } from "@coinbox/components/PinInput"'],
  id: 'pin-input',
  metadata: {
    nestable: true,
  },
}
