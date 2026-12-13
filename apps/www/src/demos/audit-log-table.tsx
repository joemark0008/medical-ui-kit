import { useState } from 'react'
import {
  AuditLogTable,
  type AuditLogTableVariant,
} from '@registry/medkit/audit-log-table/audit-log-table'
import type { AuditEvent } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: AuditLogTableVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'striped', label: 'Striped' },
  { id: 'plain', label: 'Plain' },
]

// Fictional access log of a fictional record.
const magsaysay = { name: 'Dr. Liwayway Magsaysay', role: 'Physician' }
const reyes = { name: 'Ana Reyes', role: 'Registrar' }
const cruz = { name: 'Ben Cruz', role: 'Billing' }

const events: AuditEvent[] = [
  {
    id: 'e1',
    at: '2026-12-14T07:58:00Z',
    actor: magsaysay,
    action: 'sign-in',
    subject: 'Clinic workstation 3',
    source: '10.0.0.12',
  },
  {
    id: 'e2',
    at: '2026-12-14T08:01:00Z',
    actor: magsaysay,
    action: 'view',
    subject: 'Patient MRN-00042',
    source: '10.0.0.12',
  },
  {
    id: 'e3',
    at: '2026-12-14T08:06:00Z',
    actor: magsaysay,
    action: 'create',
    subject: 'Clinical note 5120',
    detail: 'Progress note, signed',
    source: '10.0.0.12',
  },
  {
    id: 'e4',
    at: '2026-12-14T08:40:00Z',
    actor: reyes,
    action: 'update',
    subject: 'Patient MRN-00042',
    detail: 'Phone number and address changed',
    source: 'Front desk',
  },
  {
    id: 'e5',
    at: '2026-12-14T09:12:00Z',
    actor: cruz,
    action: 'denied',
    subject: 'Clinical note 5120',
    detail: 'Not on the care team',
    source: '10.0.0.40',
  },
  {
    id: 'e6',
    at: '2026-12-14T09:15:00Z',
    actor: cruz,
    action: 'view',
    subject: 'Invoice INV-2026-0142',
    source: '10.0.0.40',
  },
  {
    id: 'e7',
    at: '2026-12-14T09:16:00Z',
    actor: cruz,
    action: 'print',
    subject: 'Invoice INV-2026-0142',
    source: '10.0.0.40',
  },
  {
    id: 'e8',
    at: '2026-12-13T17:30:00Z',
    actor: reyes,
    action: 'export',
    subject: 'Appointment list, 14 Dec',
    detail: 'CSV, 42 rows',
    source: 'Front desk',
  },
  {
    id: 'e9',
    at: '2026-12-13T17:31:00Z',
    actor: reyes,
    action: 'sign-out',
    subject: 'Front desk workstation',
    source: 'Front desk',
  },
  {
    id: 'e10',
    at: '2026-12-13T11:02:00Z',
    actor: magsaysay,
    action: 'delete',
    subject: 'Draft note 5098',
    detail: 'Draft discarded',
    source: '10.0.0.12',
  },
]

export function AuditLogTableDemo() {
  const [variant, setVariant] = useState<AuditLogTableVariant>('default')
  const [dense, setDense] = useState(false)
  const [selected, setSelected] = useState<AuditEvent>()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Table look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as AuditLogTableVariant)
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
      </div>
      <AuditLogTable
        variant={variant}
        dense={dense}
        events={events}
        timeZone="UTC"
        selectedId={selected?.id}
        onSelect={setSelected}
      />
      {selected ? (
        <p className="text-muted-foreground text-sm">
          Selected: {selected.actor.name}, {selected.subject}
        </p>
      ) : null}
    </div>
  )
}
