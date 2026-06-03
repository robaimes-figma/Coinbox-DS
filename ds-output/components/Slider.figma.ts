// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=50-49
// source=ds-output/components/SearchBar.tsx
// component=Slider
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Slider value={50} min={0} max={100} onChange={() => {}} label="Amount" />`,
  imports: ['import { Slider } from "@coinbox/components/SearchBar"'],
  id: 'slider',
  metadata: {
    nestable: true,
  },
}
