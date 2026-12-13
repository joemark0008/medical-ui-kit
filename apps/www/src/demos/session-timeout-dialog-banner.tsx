import { useState } from 'react'
import {
  SessionTimeoutDialogBanner,
  type SessionTimeoutDialogBannerVariant,
} from '@registry/medkit/session-timeout-dialog-banner/session-timeout-dialog-banner'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: SessionTimeoutDialogBannerVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'card', label: 'Card' },
  { id: 'plain', label: 'Plain' },
]

const fixedNow = new Date('2026-12-14T09:00:00')

export function SessionTimeoutDialogBannerDemo() {
  const [variant, setVariant] = useState<SessionTimeoutDialogBannerVariant>('default')
  const [dense, setDense] = useState(false)
  const [expiresAt, setExpiresAt] = useState<Date>()
  const [outcome, setOutcome] = useState('No warning shown yet.')

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Banner look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as SessionTimeoutDialogBannerVariant)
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
            Show (90 s warning)
          </Button>
        </div>
        <p className="text-muted-foreground text-sm" role="status">
          {outcome}
        </p>
        {/* A scrolling page: the banner stays pinned to its top. */}
        <div className="bg-background h-64 overflow-y-auto rounded-lg border">
          <SessionTimeoutDialogBanner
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
          <div className="flex flex-col gap-3 p-4 text-sm">
            <h3 className="font-semibold">Ward round notes</h3>
            {Array.from({ length: 8 }, (_, i) => (
              <p key={i} className="text-muted-foreground">
                Bed {i + 1}: reviewed, plan unchanged. Work stays usable while the banner is shown.
              </p>
            ))}
          </div>
        </div>
      </div>
      <div className="flex max-w-sm flex-col gap-2">
        <p className="text-muted-foreground text-xs">Narrow container, card look (fixed time)</p>
        <SessionTimeoutDialogBanner
          open
          variant="card"
          expiresAt={new Date(fixedNow.getTime() + 45_000)}
          now={fixedNow}
          onStay={() => {}}
          onSignOut={() => {}}
          className="static"
        />
      </div>
    </div>
  )
}
