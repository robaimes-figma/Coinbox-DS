// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=24-23
// source=ds-output/components/Overlay.tsx
// component=ConfirmDialog
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<ConfirmDialog open title="Confirm purchase" message="Buy 0.5 BTC at market price?" onConfirm={() => {}} onCancel={() => {}} />`,
  imports: ['import { ConfirmDialog } from "@coinbox/components/Overlay"'],
  id: 'confirm-dialog',
  metadata: {
    nestable: true,
  },
}
