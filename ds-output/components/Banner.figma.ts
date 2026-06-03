// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=22-35
// source=ds-output/components/Banner.tsx
// component=Banner
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Info': 'info',
    'Warning': 'warning',
    'Success': 'success',
})

export default {
  example: figma.code`<Banner variant="${variant}" message="Verify your identity to continue." onDismiss={() => {}} />`,
  imports: ['import { Banner } from "@coinbox/components/Banner"'],
  id: 'banner',
  metadata: {
    nestable: true,
  },
}
