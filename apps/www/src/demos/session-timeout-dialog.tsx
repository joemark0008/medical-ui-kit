import { useState } from 'react'
import {
  SessionTimeoutDialog,
  type SessionTimeoutDialogVariant,
} from '@registry/medkit/session-timeout-dialog/session-timeout-dialog'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: SessionTimeoutDialogVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

export function SessionTimeoutDialogDemo() {
  const [variant, setVariant] = useState<SessionTimeoutDialogVariant>('default')
  const [dense, setDense] = useState(false)
  const [expiresAt, setExpiresAt] = useState<Date>()
  const [outcome, setOutcome] = useState('No warning shown yet.')

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Dialog look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as SessionTimeoutDialogVariant)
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
        <Button size="sm" onClick={() => setExpiresAt(new Date(Date.now() + 90_000))}>
          Open (90 s warning)
        </Button>
      </div>
      <p className="text-muted-foreground text-sm" role="status">
        {outcome}
      </p>
      <SessionTimeoutDialog
        open={Boolean(expiresAt)}
        expiresAt={expiresAt ?? new Date()}
        variant={variant}
        dense={dense}
        onStay={() => {
          setExpiresAt(undefined)
          setOutcome('Session extended.')
        }}
        onSignOut={() => {
          setExpiresAt(undefined)
          setOutcome('Signed out by the person.')
        }}
        onExpire={() => {
          setExpiresAt(undefined)
          setOutcome('Session expired: the app would sign out here.')
        }}
      />
    </div>
  )
}
