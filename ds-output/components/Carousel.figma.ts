// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-80
// source=ds-output/components/Feedback.tsx
// component=Carousel
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Carousel items={[<div key="1">Earn 4% APY</div>, <div key="2">Trade stocks</div>]} />`,
  imports: ['import { Carousel } from "@coinbox/components/Feedback"'],
  id: 'carousel',
  metadata: {
    nestable: true,
  },
}
