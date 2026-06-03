// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-62
// source=ds-output/components/Cards.tsx
// component=ChartCard
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<ChartCard title="BTC Price" subtitle="Last 24h" />`,
  imports: ['import { ChartCard } from "@coinbox/components/Cards"'],
  id: 'chart-card',
  metadata: {
    nestable: true,
  },
}
