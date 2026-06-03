// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=3-10
// source=ds-output/components/Button.tsx
// component=Button
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Primary': 'primary',
    'Secondary': 'secondary',
    'Ghost': 'ghost',
    'Destructive': 'destructive',
})

export default {
  example: figma.code`<Button variant="${variant}">Primary</Button>`,
  imports: ['import { Button } from "@coinbox/components/Button"'],
  id: 'button',
  metadata: {
    nestable: true,
  },
}
