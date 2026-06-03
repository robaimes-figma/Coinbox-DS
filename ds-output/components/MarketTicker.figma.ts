// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-60
// source=ds-output/components/Crypto.tsx
// component=MarketTicker
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<MarketTicker items={[{ symbol: 'BTC', price: 67420, change: 2.4 }, { symbol: 'ETH', price: 3512, change: -0.8 }]} />`,
  imports: ['import { MarketTicker } from "@coinbox/components/Crypto"'],
  id: 'market-ticker',
  metadata: {
    nestable: true,
  },
}
