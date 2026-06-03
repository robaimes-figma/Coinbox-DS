// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-51
// source=ds-output/components/Typography.tsx
// component=Caption
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Caption>Last updated 2 min ago</Caption>`,
  imports: ['import { Caption } from "@coinbox/components/Typography"'],
  id: 'caption',
  metadata: {
    nestable: true,
  },
}
