// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=51-35
// source=ds-output/components/Dropdown.tsx
// component=Toast
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Toast message="Copied to clipboard" variant="info" onDismiss={() => {}} />`,
  imports: ['import { Toast } from "@coinbox/components/Dropdown"'],
  id: 'toast',
  metadata: {
    nestable: true,
  },
}
