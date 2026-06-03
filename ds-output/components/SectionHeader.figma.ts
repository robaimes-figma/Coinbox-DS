// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-58
// source=ds-output/components/Navigation.tsx
// component=SectionHeader
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<SectionHeader title="Recent activity" actionLabel="View all" onAction={() => {}} />`,
  imports: ['import { SectionHeader } from "@coinbox/components/Navigation"'],
  id: 'section-header',
  metadata: {
    nestable: true,
  },
}
