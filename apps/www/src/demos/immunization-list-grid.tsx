import { useState } from 'react'
import { ImmunizationListGrid } from '@registry/medkit/immunization-list-grid/immunization-list-grid'
import type { Immunization } from '@registry/medkit/lib/medkit'
import { Button } from '@/components/ui/button'

// Fictional record. Every status is the record's own word: the grid never decides that a dose
// is overdue.
const record: Immunization[] = [
  {
    id: 'i1',
    vaccine: 'Hepatitis B',
    date: '2023-12-01',
    series: { dose: 1, of: 3 },
    lot: 'HB-2311A',
    manufacturer: 'Fictional Biologics',
    administeredBy: 'L. Villanueva, RN',
  },
  {
    id: 'i2',
    vaccine: 'Hepatitis B',
    date: '2024-01-05',
    series: { dose: 2, of: 3 },
    lot: 'HB-2312C',
  },
  {
    id: 'i3',
    vaccine: 'Hepatitis B',
    date: '2024-06-20',
    series: { dose: 3, of: 3 },
    lot: 'HB-2405F',
  },
  { id: 'i4', vaccine: 'MMR', date: '2025-02-14', series: { dose: 1, of: 2 }, lot: 'MR-2501B' },
  {
    id: 'i5',
    vaccine: 'MMR',
    status: 'overdue',
    dueDate: '2026-02-14',
    series: { dose: 2, of: 2 },
    note: 'Recall letter sent',
  },
  {
    id: 'i6',
    vaccine: 'Influenza',
    date: '2025-10-01',
    doseLabel: '2025–26 season',
    lot: 'FL-2509K',
  },
  {
    id: 'i7',
    vaccine: 'Influenza',
    status: 'refused',
    date: '2026-10-05',
    doseLabel: '2026–27 season',
    note: 'Declined; leaflet given',
  },
  { id: 'i8', vaccine: 'Tdap', date: '2016-03-14', lot: 'TD-1602A' },
  { id: 'i9', vaccine: 'Tdap', status: 'due', dueDate: '2027-01-15', doseLabel: 'Booster' },
  { id: 'i10', vaccine: 'Yellow fever', status: 'contraindicated', date: '2026-11-02' },
]

export function ImmunizationListGridDemo() {
  const [selected, setSelected] = useState<Immunization | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <ImmunizationListGrid
        immunizations={record}
        onSelect={setSelected}
        actions={
          <Button variant="outline" size="sm">
            Print card
          </Button>
        }
      />
      <p className="text-muted-foreground text-sm" aria-live="polite">
        {selected
          ? `Selected: ${selected.vaccine}${selected.doseLabel ? ` · ${selected.doseLabel}` : selected.series ? ` · Dose ${selected.series.dose}` : ''}`
          : 'Select a dose'}
      </p>

      <ImmunizationListGrid
        variant="ledger"
        title="Vaccination record"
        immunizations={record}
        minColumns={4}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="max-w-sm">
          <ImmunizationListGrid variant="plain" dense immunizations={record.slice(0, 5)} />
        </div>
        <div className="flex flex-col gap-4">
          <ImmunizationListGrid immunizations={[]} loading />
          <ImmunizationListGrid
            immunizations={[]}
            status="none"
            recordedAt="2026-02-10"
            recordedBy="Dr Reyes"
          />
        </div>
      </div>
    </div>
  )
}
