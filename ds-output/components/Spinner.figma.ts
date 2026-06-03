// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=51-38
// source=ds-output/components/Loader.tsx
// component=Spinner
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Spinner size="md" />`,
  imports: ['import { Spinner } from "@coinbox/components/Loader"'],
  id: 'spinner',
  metadata: {
    nestable: true,
  },
}
