// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-62
// source=ds-output/components/Crypto.tsx
// component=CryptoIcon
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<CryptoIcon symbol="BTC" size={32} />`,
  imports: ['import { CryptoIcon } from "@coinbox/components/Crypto"'],
  id: 'crypto-icon',
  metadata: {
    nestable: true,
  },
}
