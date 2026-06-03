// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-57
// source=ds-output/components/StatCard.tsx
// component=StatCard
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<StatCard label="24h Volume" value="$2.4B" trend={12.3} trendLabel="vs yesterday" />`,
  imports: ['import { StatCard } from "@coinbox/components/StatCard"'],
  id: 'stat-card',
  metadata: {
    nestable: true,
  },
}
