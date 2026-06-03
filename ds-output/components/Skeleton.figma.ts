// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=23-6
// source=ds-output/components/Loader.tsx
// component=Skeleton
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Skeleton width="100%" height={120} />`,
  imports: ['import { Skeleton } from "@coinbox/components/Loader"'],
  id: 'skeleton',
  metadata: {
    nestable: true,
  },
}
