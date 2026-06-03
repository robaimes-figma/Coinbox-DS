// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-42
// source=ds-output/components/Dropdown.tsx
// component=Dropdown
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Dropdown trigger={<button>Menu</button>} items={[{ label: 'Portfolio', onClick: () => {} }, { label: 'Settings', onClick: () => {} }]} />`,
  imports: ['import { Dropdown } from "@coinbox/components/Dropdown"'],
  id: 'dropdown',
  metadata: {
    nestable: true,
  },
}
