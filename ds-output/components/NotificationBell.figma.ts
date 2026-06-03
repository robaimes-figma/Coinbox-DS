// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=55-88
// source=ds-output/components/Feedback.tsx
// component=NotificationBell
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<NotificationBell count={3} />`,
  imports: ['import { NotificationBell } from "@coinbox/components/Feedback"'],
  id: 'notification-bell',
  metadata: {
    nestable: true,
  },
}
