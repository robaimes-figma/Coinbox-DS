// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-72
// source=ds-output/components/Hero.tsx
// component=Hero
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Hero title="Jump start your crypto portfolio" subtitle="Buy, sell, and store hundreds of cryptocurrencies." primaryCta="Get started" />`,
  imports: ['import { Hero } from "@coinbox/components/Hero"'],
  id: 'hero',
  metadata: {
    nestable: true,
  },
}
