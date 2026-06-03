// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-66
// source=ds-output/components/Crypto.tsx
// component=BalanceRow
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<BalanceRow label="Available balance" value="$12,458.32" />`,
  imports: ['import { BalanceRow } from "@coinbox/components/Crypto"'],
  id: 'balance-row',
  metadata: {
    nestable: true,
  },
}
