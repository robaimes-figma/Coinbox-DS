// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=23-2
// source=ds-output/components/Loader.tsx
// component=ProgressBar
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<ProgressBar value={65} label="Uploading..." />`,
  imports: ['import { ProgressBar } from "@coinbox/components/Loader"'],
  id: 'progress-bar',
  metadata: {
    nestable: true,
  },
}
