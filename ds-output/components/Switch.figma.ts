// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=24-14
// source=ds-output/components/FormControls.tsx
// component=Switch
import figma from 'figma'

const instance = figma.selectedInstance

const state = instance.getEnum('State', {
    'Off': 'off',
    'On': 'on',
})

export default {
  example: figma.code`<Switch checked={state === 'on'} label="Notifications" onChange={() => {}} />`,
  imports: ['import { Switch } from "@coinbox/components/FormControls"'],
  id: 'switch',
  metadata: {
    nestable: true,
  },
}
