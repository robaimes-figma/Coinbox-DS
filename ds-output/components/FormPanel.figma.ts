// url=https://www.figma.com/design/0lEF7ID4brCUxUw2Urr7x8/Coinbox-Design-System?node-id=104-35
// source=ds-output/components/FormPanel.tsx
// component=FormPanel
import figma from 'figma'

const instance = figma.selectedInstance

export default {
  example: figma.code`<FormPanel
  title="Send crypto"
  description="Enter recipient and amount."
  actions={
    <>
      <Button variant="secondary">Cancel</Button>
      <Button>Continue</Button>
    </>
  }
>
  <Input label="Wallet address" placeholder="0x..." fullWidth />
  <Input label="Amount" type="number" placeholder="0.00" fullWidth />
</FormPanel>`,
  imports: [
    'import { FormPanel } from "@coinbox/components/FormPanel"',
    'import { Input } from "@coinbox/components/Input"',
    'import { Button } from "@coinbox/components/Button"',
  ],
  id: 'form-panel',
  metadata: {
    nestable: true,
  },
}
