import { useState } from 'react'
import { OtpForm, type OtpFormVariant } from '@registry/medkit/otp-form/otp-form'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: OtpFormVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

/** The demo accepts 123456 and refuses any other code. */
export function OtpFormDemo() {
  const [variant, setVariant] = useState<OtpFormVariant>('default')
  const [dense, setDense] = useState(false)
  const [sent, setSent] = useState(0)

  async function verify(code: string) {
    await new Promise((resolve) => setTimeout(resolve, 600))
    if (code !== '123456') throw new Error('wrong code')
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Form look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as OtpFormVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
        <span className="text-muted-foreground text-sm">
          The code is 123456. Codes resent: {sent}.
        </span>
      </div>
      <div className="max-w-md">
        <OtpForm
          variant={variant}
          dense={dense}
          sentTo="+63 900 000 1234"
          resendAfter={15}
          hrefs={{ other: '#other' }}
          onSubmit={verify}
          onResend={async () => {
            await new Promise((resolve) => setTimeout(resolve, 400))
            setSent((n) => n + 1)
          }}
        />
      </div>
    </div>
  )
}
