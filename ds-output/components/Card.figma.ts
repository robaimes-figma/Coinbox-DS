// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=15-8
// source=ds-output/components/Card.tsx
// component=Card
import figma from 'figma'

const instance = figma.selectedInstance

const elevated = instance.getEnum('Elevated', {
    'False': 'false',
    'True': 'true',
})

export default {
  example: figma.code`${elevated === 'true' ? `<Card elevated padding="md">Card content</Card>` : `<Card padding="md">Card content</Card>`}`,
  imports: ['import { Card } from "@coinbox/components/Card"'],
  id: 'card',
  metadata: {
    nestable: true,
  },
}
