// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=49-10
// source=ds-output/components/AssetRow.tsx
// component=AssetRow
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<AssetRow symbol="BTC" name="Bitcoin" price={67420} changePercent={2.4} type="crypto" />`,
  imports: ['import { AssetRow } from "@coinbox/components/AssetRow"'],
  id: 'asset-row',
  metadata: {
    nestable: true,
  },
}
