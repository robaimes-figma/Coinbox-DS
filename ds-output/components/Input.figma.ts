// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=14-15
// source=ds-output/components/Input.tsx
// component=Input
import figma from 'figma'

const instance = figma.selectedInstance

const state = instance.getEnum('State', {
    'Default': 'default',
    'Filled': 'filled',
    'Error': 'error',
})

export default {
  example: figma.code`${state === 'error' ? `<Input label="Email" placeholder="you@example.com" error="Invalid email" fullWidth />` : `<Input label="Email" placeholder="you@example.com" fullWidth />`}`,
  imports: ['import { Input } from "@coinbox/components/Input"'],
  id: 'input',
  metadata: {
    nestable: true,
  },
}
