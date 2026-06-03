// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-45
// source=ds-output/components/Typography.tsx
// component=Headline
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Headline>Market update</Headline>`,
  imports: ['import { Headline } from "@coinbox/components/Typography"'],
  id: 'headline',
  metadata: {
    nestable: true,
  },
}
