import { useState } from 'react'
import {
  FluidBalanceChart,
  type FluidBalanceChartVariant,
} from '@registry/medkit/fluid-balance-chart/fluid-balance-chart'
import type { FluidEntry } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: FluidBalanceChartVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'striped', label: 'Striped' },
]

// Fictional 24-hour chart, 07:00 to 07:00.
const initial: FluidEntry[] = [
  { id: 'f1', at: '2026-12-12T07:30:00Z', kind: 'oral', volumeMl: 200, recordedBy: 'RN Cruz' },
  {
    id: 'f2',
    at: '2026-12-12T08:00:00Z',
    kind: 'iv',
    label: '0.9% NaCl',
    route: 'peripheral line',
    volumeMl: 500,
    recordedBy: 'RN Cruz',
    note: 'Maintenance, 125 mL/h',
  },
  { id: 'f3', at: '2026-12-12T10:00:00Z', kind: 'urine', volumeMl: 300, recordedBy: 'RN Cruz' },
  { id: 'f4', at: '2026-12-12T12:00:00Z', kind: 'oral', volumeMl: 250, recordedBy: 'RN Cruz' },
  { id: 'f5', at: '2026-12-12T12:00:00Z', kind: 'iv', label: '0.9% NaCl', volumeMl: 500 },
  { id: 'f6', at: '2026-12-12T14:30:00Z', kind: 'urine', volumeMl: 400, recordedBy: 'RN Cruz' },
  { id: 'f7', at: '2026-12-12T16:00:00Z', kind: 'emesis', volumeMl: 80, note: 'Once, after lunch' },
  { id: 'f8', at: '2026-12-12T18:00:00Z', kind: 'oral', volumeMl: 150, recordedBy: 'RN Cruz' },
  {
    id: 'f9',
    at: '2026-12-12T20:00:00Z',
    kind: 'iv',
    label: '0.9% NaCl',
    volumeMl: 500,
    recordedBy: 'RN Dela Peña',
  },
  {
    id: 'f10',
    at: '2026-12-12T22:00:00Z',
    kind: 'urine',
    volumeMl: 350,
    recordedBy: 'RN Dela Peña',
  },
  {
    id: 'f11',
    at: '2026-12-13T02:00:00Z',
    kind: 'urine',
    volumeMl: 300,
    recordedBy: 'RN Dela Peña',
  },
  {
    id: 'f12',
    at: '2026-12-13T04:00:00Z',
    kind: 'drain',
    volumeMl: 40,
    route: 'JP drain',
    recordedBy: 'RN Dela Peña',
  },
  {
    id: 'f13',
    at: '2026-12-13T06:00:00Z',
    kind: 'oral',
    volumeMl: 100,
    recordedBy: 'RN Dela Peña',
  },
]

export function FluidBalanceChartDemo() {
  const [variant, setVariant] = useState<FluidBalanceChartVariant>('default')
  const [dense, setDense] = useState(false)
  const [byShift, setByShift] = useState(false)
  const [entries, setEntries] = useState<FluidEntry[]>(initial)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Chart look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as FluidBalanceChartVariant)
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
        <Toggle size="sm" variant="outline" pressed={byShift} onPressedChange={setByShift}>
          By shift
        </Toggle>
      </div>

      <FluidBalanceChart
        entries={entries}
        periodStart="2026-12-12T07:00:00Z"
        periodEnd="2026-12-13T07:00:00Z"
        timeZone="UTC"
        groupBy={byShift ? 'shift' : 'none'}
        variant={variant}
        dense={dense}
        onAdd={(entry) =>
          setEntries((current) => [...current, { ...entry, id: `f${current.length + 1}` }])
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="max-w-sm">
          <FluidBalanceChart
            title="Night shift"
            entries={entries}
            periodStart="2026-12-12T19:00:00Z"
            periodEnd="2026-12-13T07:00:00Z"
            timeZone="UTC"
            showTotalsByKind={false}
            variant={variant}
            dense
          />
        </div>
        <div className="flex flex-col gap-4">
          <FluidBalanceChart entries={[]} variant={variant} dense={dense} />
          <FluidBalanceChart entries={[]} variant={variant} dense={dense} loading />
        </div>
      </div>
    </div>
  )
}
