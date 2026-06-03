// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-34
// source=ds-output/components/Chip.tsx
// component=Tag
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Tag>New</Tag>`,
  imports: ['import { Tag } from "@coinbox/components/Chip"'],
  id: 'tag',
  metadata: {
    nestable: true,
  },
}
