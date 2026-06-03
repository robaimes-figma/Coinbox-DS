// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=51-48
// source=ds-output/components/Modal.tsx
// component=Modal
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Modal open title="Confirm trade" onClose={() => {}} primaryAction={{ label: 'Confirm', onClick: () => {} }} secondaryAction={{ label: 'Cancel', onClick: () => {} }}>Review your order before submitting.</Modal>`,
  imports: ['import { Modal } from "@coinbox/components/Modal"'],
  id: 'modal',
  metadata: {
    nestable: true,
  },
}
