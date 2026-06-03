// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-66
// source=ds-output/components/Cards.tsx
// component=MetricTile
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<MetricTile label="APY" value="4.25%" change={0.5} />`,
  imports: ['import { MetricTile } from "@coinbox/components/Cards"'],
  id: 'metric-tile',
  metadata: {
    nestable: true,
  },
}
