// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=52-70
// source=ds-output/components/Navigation.tsx
// component=Pagination
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Pagination page={1} totalPages={5} onPageChange={() => {}} />`,
  imports: ['import { Pagination } from "@coinbox/components/Navigation"'],
  id: 'pagination',
  metadata: {
    nestable: true,
  },
}
