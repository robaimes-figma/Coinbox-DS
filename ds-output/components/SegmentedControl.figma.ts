// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=19-33
// source=ds-output/components/Trading.tsx
// component=SegmentedControl
import figma from 'figma'

const instance = figma.selectedInstance

const side = instance.getEnum('Side', {
    'Buy': 'buy',
    'Sell': 'sell',
})

export default {
  example: figma.code`<SegmentedControl options={[{ value: 'buy', label: 'Buy' }, { value: 'sell', label: 'Sell' }]} value="${side}" onChange={() => {}} />`,
  imports: ['import { SegmentedControl } from "@coinbox/components/Trading"'],
  id: 'segmented-control',
  metadata: {
    nestable: true,
  },
}
