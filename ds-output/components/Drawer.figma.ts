// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=51-53
// source=ds-output/components/Overlay.tsx
// component=Drawer
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Drawer open title="Filters" onClose={() => {}}>Asset type, date range, status</Drawer>`,
  imports: ['import { Drawer } from "@coinbox/components/Overlay"'],
  id: 'drawer',
  metadata: {
    nestable: true,
  },
}
