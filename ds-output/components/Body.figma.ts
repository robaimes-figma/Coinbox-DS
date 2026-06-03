// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-47
// source=ds-output/components/Typography.tsx
// component=Body
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Body>Coinbox helps millions buy, sell, and store crypto.</Body>`,
  imports: ['import { Body } from "@coinbox/components/Typography"'],
  id: 'body',
  metadata: {
    nestable: true,
  },
}
