// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-54
// source=ds-output/components/Navigation.tsx
// component=Breadcrumb
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Portfolio' }]} />`,
  imports: ['import { Breadcrumb } from "@coinbox/components/Navigation"'],
  id: 'breadcrumb',
  metadata: {
    nestable: true,
  },
}
