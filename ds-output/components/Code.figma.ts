// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=54-53
// source=ds-output/components/Typography.tsx
// component=Code
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Code>0x71C7656EC7ab88b098defB751B7401B5f6d8976F</Code>`,
  imports: ['import { Code } from "@coinbox/components/Typography"'],
  id: 'code',
  metadata: {
    nestable: true,
  },
}
