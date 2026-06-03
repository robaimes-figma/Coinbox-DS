// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-55
// source=ds-output/components/Typography.tsx
// component=Legal
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Legal>Not investment advice. Capital at risk.</Legal>`,
  imports: ['import { Legal } from "@coinbox/components/Typography"'],
  id: 'legal',
  metadata: {
    nestable: true,
  },
}
