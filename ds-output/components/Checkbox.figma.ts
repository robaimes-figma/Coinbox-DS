// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=24-22
// source=ds-output/components/FormControls.tsx
// component=Checkbox
import figma from 'figma'

const instance = figma.selectedInstance

const state = instance.getEnum('State', {
    'Unchecked': 'unchecked',
    'Checked': 'checked',
})

export default {
  example: figma.code`<Checkbox checked={state === 'checked'} label="I agree to the terms" onChange={() => {}} />`,
  imports: ['import { Checkbox } from "@coinbox/components/FormControls"'],
  id: 'checkbox',
  metadata: {
    nestable: true,
  },
}
