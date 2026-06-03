// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-41
// source=ds-output/components/Typography.tsx
// component=Title2
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Title2>Recent transactions</Title2>`,
  imports: ['import { Title2 } from "@coinbox/components/Typography"'],
  id: 'title-2',
  metadata: {
    nestable: true,
  },
}
