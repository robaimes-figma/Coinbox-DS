// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=23-24
// source=ds-output/components/Cards.tsx
// component=PricingCard
import figma from 'figma'

const instance = figma.selectedInstance

const plan = instance.getEnum('Plan', {
    'Basic': 'basic',
    'Pro': 'pro',
})

export default {
  example: figma.code`<PricingCard plan="${plan}" price="$0" features={['Trade crypto', 'Basic charts']} />`,
  imports: ['import { PricingCard } from "@coinbox/components/Cards"'],
  id: 'pricing-card',
  metadata: {
    nestable: true,
  },
}
