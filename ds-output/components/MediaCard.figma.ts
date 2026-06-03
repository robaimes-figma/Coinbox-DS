// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=53-72
// source=ds-output/components/Cards.tsx
// component=MediaCard
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<MediaCard title="Learn about crypto" description="3 min read" actionLabel="Read" onAction={() => {}} />`,
  imports: ['import { MediaCard } from "@coinbox/components/Cards"'],
  id: 'media-card',
  metadata: {
    nestable: true,
  },
}
