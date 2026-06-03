// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-49
// source=ds-output/components/Navbar.tsx
// component=Navbar
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Navbar logo="Coinbox" links={[{ label: 'Home', href: '/' }, { label: 'Trade', href: '/trade' }]} ctaLabel="Get started" />`,
  imports: ['import { Navbar } from "@coinbox/components/Navbar"'],
  id: 'navbar',
  metadata: {
    nestable: true,
  },
}
