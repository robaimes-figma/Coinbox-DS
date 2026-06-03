// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=50-57
// source=ds-output/components/SearchBar.tsx
// component=RadioGroup
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<RadioGroup name="plan" options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]} value="a" onChange={() => {}} />`,
  imports: ['import { RadioGroup } from "@coinbox/components/SearchBar"'],
  id: 'radio-group',
  metadata: {
    nestable: true,
  },
}
