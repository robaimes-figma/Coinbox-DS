// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=49-2
// source=ds-output/components/PortfolioCard.tsx
// component=PortfolioCard
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<PortfolioCard title="Portfolio" totalValue={18432.5} changePercent={5.67} productType="crypto" />`,
  imports: ['import { PortfolioCard } from "@coinbox/components/PortfolioCard"'],
  id: 'portfolio-card',
  metadata: {
    nestable: true,
  },
}
