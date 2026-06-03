// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=19-13
// source=ds-output/components/IconButton.tsx
// component=IconButton
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Primary': 'primary',
    'Secondary': 'secondary',
    'Ghost': 'ghost',
})

export default {
  example: figma.code`<IconButton variant="${variant}" icon="★" label="Action" />`,
  imports: ['import { IconButton } from "@coinbox/components/IconButton"'],
  id: 'icon-button',
  metadata: {
    nestable: true,
  },
}
