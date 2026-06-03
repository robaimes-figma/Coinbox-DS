// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=50-44
// source=ds-output/components/SearchBar.tsx
// component=SearchBar
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<SearchBar placeholder="Search assets..." onSearch={(q) => {}} />`,
  imports: ['import { SearchBar } from "@coinbox/components/SearchBar"'],
  id: 'search-bar',
  metadata: {
    nestable: true,
  },
}
