// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-37
// source=ds-output/components/Chip.tsx
// component=FilterChip
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<FilterChip label="All assets" selected onClick={() => {}} />`,
  imports: ['import { FilterChip } from "@coinbox/components/Chip"'],
  id: 'filter-chip',
  metadata: {
    nestable: true,
  },
}
