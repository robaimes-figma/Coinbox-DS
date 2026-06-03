// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-93
// source=ds-output/components/Navigation.tsx
// component=Sidebar
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Sidebar items={[{ id: 'dash', label: 'Dashboard' }, { id: 'trade', label: 'Trade' }]} activeId="dash" onSelect={() => {}} />`,
  imports: ['import { Sidebar } from "@coinbox/components/Navigation"'],
  id: 'sidebar',
  metadata: {
    nestable: true,
  },
}
