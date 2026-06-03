// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-49
// source=ds-output/components/Typography.tsx
// component=Label
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Label>Email address</Label>`,
  imports: ['import { Label } from "@coinbox/components/Typography"'],
  id: 'label',
  metadata: {
    nestable: true,
  },
}
