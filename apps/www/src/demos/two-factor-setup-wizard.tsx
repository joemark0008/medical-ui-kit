import { useState } from 'react'
import {
  TwoFactorSetupWizard,
  type TwoFactorSetupWizardVariant,
} from '@registry/medkit/two-factor-setup-wizard/two-factor-setup-wizard'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: TwoFactorSetupWizardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// A placeholder picture stands in for the QR code the application would generate.
const qrPlaceholder = `data:image/svg+xml;utf8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 21 21" shape-rendering="crispEdges"><rect width="21" height="21" fill="#fff"/><path d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z" fill="#000"/><path d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z" fill="#fff"/><path d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM9 1h2v2H9zM8 4h3v1H8zM9 8h4v2H9zM14 9h3v3h-3zM8 12h2v3H8zM11 14h3v2h-3zM15 15h4v2h-4zM12 18h3v3h-3zM18 18h3v1h-3z" fill="#000"/></svg>',
)}`

// Fictional values: not a working secret.
const setup = {
  secret: 'JBSW Y3DP EHPK 3PXP',
  qrCodeUrl: qrPlaceholder,
  account: 'San Lorenzo Clinic (l.magsaysay)',
  recoveryCodes: [
    'a1b2-c3d4',
    'e5f6-g7h8',
    'i9j0-k1l2',
    'm3n4-o5p6',
    'q7r8-s9t0',
    'u1v2-w3x4',
    'y5z6-a7b8',
    'c9d0-e1f2',
  ],
}

/** The demo accepts 123456 and refuses any other code. */
export function TwoFactorSetupWizardDemo() {
  const [variant, setVariant] = useState<TwoFactorSetupWizardVariant>('default')
  const [dense, setDense] = useState(false)
  const [run, setRun] = useState(0)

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
          aria-label="Wizard look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as TwoFactorSetupWizardVariant)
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
        <Button size="sm" variant="ghost" onClick={() => setRun((n) => n + 1)}>
          Start over
        </Button>
        <span className="text-muted-foreground text-sm">The code is 123456.</span>
      </div>
      <div className="max-w-xl">
        <TwoFactorSetupWizard
          key={run}
          variant={variant}
          dense={dense}
          setup={setup}
          onVerify={verify}
        />
      </div>
      <p className="text-muted-foreground text-sm">In a narrow container:</p>
      <div className="max-w-sm">
        <TwoFactorSetupWizard
          key={`narrow-${run}`}
          variant="outline"
          dense
          setup={setup}
          onVerify={verify}
        />
      </div>
    </div>
  )
}
