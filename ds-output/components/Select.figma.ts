// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=50-61
// source=ds-output/components/FormControls.tsx
// component=Select
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Select label="Asset" options={[{ value: 'btc', label: 'Bitcoin' }]} value="btc" onChange={() => {}} />`,
  imports: ['import { Select } from "@coinbox/components/FormControls"'],
  id: 'select',
  metadata: {
    nestable: true,
  },
}
