// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=19-6
// source=ds-output/components/Link.tsx
// component=Link
import figma from 'figma'

const instance = figma.selectedInstance

const variant = instance.getEnum('Variant', {
    'Primary': 'primary',
    'Muted': 'muted',
})

export default {
  example: figma.code`<Link variant="${variant}" href="#">Learn more</Link>`,
  imports: ['import { Link } from "@coinbox/components/Link"'],
  id: 'link',
  metadata: {
    nestable: true,
  },
}
