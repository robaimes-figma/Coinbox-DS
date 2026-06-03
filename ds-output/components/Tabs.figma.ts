// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-103
// source=ds-output/components/Tabs.tsx
// component=Tabs
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Tabs items={[{ id: 'overview', label: 'Overview', content: <>...</> }, { id: 'activity', label: 'Activity', content: <>...</> }]} defaultTab="overview" />`,
  imports: ['import { Tabs } from "@coinbox/components/Tabs"'],
  id: 'tabs',
  metadata: {
    nestable: true,
  },
}
