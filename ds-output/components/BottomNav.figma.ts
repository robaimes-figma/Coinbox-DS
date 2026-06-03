// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=23-47
// source=ds-output/components/Navigation.tsx
// component=BottomNav
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<BottomNav items={[{ id: 'home', label: 'Home' }, { id: 'portfolio', label: 'Portfolio' }]} activeId="home" onChange={() => {}} />`,
  imports: ['import { BottomNav } from "@coinbox/components/Navigation"'],
  id: 'bottom-nav',
  metadata: {
    nestable: true,
  },
}
