// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=24-2
// source=ds-output/components/TextArea.tsx
// component=TextArea
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<TextArea label="Notes" placeholder="Add a note..." rows={4} fullWidth />`,
  imports: ['import { TextArea } from "@coinbox/components/TextArea"'],
  id: 'textarea',
  metadata: {
    nestable: true,
  },
}
