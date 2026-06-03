// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=51-58
// source=ds-output/components/Overlay.tsx
// component=BottomSheet
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<BottomSheet open title="Choose payment method" onClose={() => {}}>Bank account · •••• 4242</BottomSheet>`,
  imports: ['import { BottomSheet } from "@coinbox/components/Overlay"'],
  id: 'bottom-sheet',
  metadata: {
    nestable: true,
  },
}
