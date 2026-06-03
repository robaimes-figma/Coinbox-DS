// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-47
// source=ds-output/components/ListCell.tsx
// component=Accordion
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<Accordion items={[{ title: 'What is staking?', content: 'Staking lets you earn rewards on eligible assets.' }]} />`,
  imports: ['import { Accordion } from "@coinbox/components/ListCell"'],
  id: 'accordion',
  metadata: {
    nestable: true,
  },
}
