// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=15-18
// source=ds-output/components/Alert.tsx
// component=Alert
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Info': 'info',
    'Success': 'success',
    'Error': 'error',
})

export default {
  example: figma.code`<Alert variant="${variant}" title="Notice">Your changes have been saved.</Alert>`,
  imports: ['import { Alert } from "@coinbox/components/Alert"'],
  id: 'alert',
  metadata: {
    nestable: true,
  },
}
