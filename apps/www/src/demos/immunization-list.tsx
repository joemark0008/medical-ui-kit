import { useState } from 'react'
import {
  ImmunizationList,
  type ImmunizationListVariant,
} from '@registry/medkit/immunization-list/immunization-list'
import type { Immunization } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: ImmunizationListVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

// Fictional record; the dates are relative to `now` so the "ago" text stays stable. Every
// status is the record's own word: the list never decides that a dose is overdue.
const now = '2026-12-12'

const record: Immunization[] = [
  {
    id: 'i1',
    vaccine: 'Hepatitis B',
    date: '2023-12-01',
    series: { dose: 1, of: 3 },
    site: 'Left deltoid',
    route: 'IM',
    lot: 'HB-2311A',
    manufacturer: 'Fictional Biologics',
    administeredBy: 'L. Villanueva, RN',
  },
  {
    id: 'i2',
    vaccine: 'Hepatitis B',
    date: '2024-01-05',
    series: { dose: 2, of: 3 },
    site: 'Left deltoid',
    route: 'IM',
    lot: 'HB-2312C',
    manufacturer: 'Fictional Biologics',
    administeredBy: 'L. Villanueva, RN',
  },
  {
    id: 'i3',
    vaccine: 'Hepatitis B',
    date: '2024-06-20',
    series: { dose: 3, of: 3 },
    site: 'Right deltoid',
    route: 'IM',
    lot: 'HB-2405F',
    manufacturer: 'Fictional Biologics',
    administeredBy: 'M. Dela Cruz, RN',
  },
  {
    id: 'i4',
    vaccine: 'MMR',
    date: '2025-02-14',
    series: { dose: 1, of: 2 },
    site: 'Left upper arm',
    route: 'Subcut',
    lot: 'MR-2501B',
    manufacturer: 'Sample Vaccines Ltd',
    administeredBy: 'M. Dela Cruz, RN',
  },
  {
    id: 'i5',
    vaccine: 'MMR',
    status: 'overdue',
    dueDate: '2026-02-14',
    series: { dose: 2, of: 2 },
    note: 'Missed the February appointment; recall letter sent',
  },
  {
    id: 'i6',
    vaccine: 'Influenza',
    date: '2025-10-01',
    doseLabel: '2025–26 season',
    site: 'Left deltoid',
    route: 'IM',
    lot: 'FL-2509K',
    manufacturer: 'Sample Vaccines Ltd',
    administeredBy: 'Pharmacy, Barangay Health Centre',
  },
  {
    id: 'i7',
    vaccine: 'Influenza',
    status: 'refused',
    date: '2026-10-05',
    doseLabel: '2026–27 season',
    note: 'Patient declined this season; leaflet given',
  },
  {
    id: 'i8',
    vaccine: 'Tdap',
    date: '2016-03-14',
    site: 'Right deltoid',
    route: 'IM',
    lot: 'TD-1602A',
    manufacturer: 'Fictional Biologics',
  },
  {
    id: 'i9',
    vaccine: 'Tdap',
    status: 'due',
    dueDate: '2027-01-15',
    doseLabel: 'Booster',
    note: 'Ten-year booster',
  },
  {
    id: 'i10',
    vaccine: 'Yellow fever',
    status: 'contraindicated',
    date: '2026-11-02',
    note: 'Severe egg allergy documented; travel letter issued',
  },
  {
    id: 'i11',
    vaccine: 'Varicella',
    status: 'not-given',
    note: 'History of chickenpox in childhood',
  },
]

export function ImmunizationListDemo() {
  const [variant, setVariant] = useState<ImmunizationListVariant>('default')
  const [dense, setDense] = useState(false)
  const [groupBy, setGroupBy] = useState<'vaccine' | 'none'>('vaccine')
  const [selected, setSelected] = useState<Immunization | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="List look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as ImmunizationListVariant)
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
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Grouping"
          value={groupBy}
          onValueChange={(value) => {
            if (value) setGroupBy(value as 'vaccine' | 'none')
          }}
        >
          <ToggleGroupItem value="vaccine">By vaccine</ToggleGroupItem>
          <ToggleGroupItem value="none">One list</ToggleGroupItem>
        </ToggleGroup>
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected
            ? `Selected: ${selected.vaccine}${selected.doseLabel ? ` · ${selected.doseLabel}` : selected.series ? ` · Dose ${selected.series.dose}` : ''}`
            : 'Select a dose'}
        </span>
      </div>

      <ImmunizationList
        immunizations={record}
        now={now}
        variant={variant}
        dense={dense}
        groupBy={groupBy}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            Record dose
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <ImmunizationList
          immunizations={record}
          now={now}
          variant={variant}
          dense={dense}
          title="Recent immunizations"
          max={4}
        />
        <div className="flex flex-col gap-4">
          <ImmunizationList
            immunizations={[]}
            status="none"
            recordedAt="2026-02-10"
            recordedBy="Dr Reyes"
            variant={variant}
            dense={dense}
          />
          <ImmunizationList immunizations={[]} variant={variant} dense={dense} />
          <ImmunizationList
            immunizations={[]}
            variant={variant}
            dense={dense}
            loading
            loadingRows={3}
          />
        </div>
      </div>
    </div>
  )
}
