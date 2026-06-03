// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=23-44
// source=ds-output/components/Trading.tsx
// component=WalletAddress
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<WalletAddress address="0x71C7...8976F" onCopy={() => {}} />`,
  imports: ['import { WalletAddress } from "@coinbox/components/Trading"'],
  id: 'wallet-address',
  metadata: {
    nestable: true,
  },
}
