import { useState } from 'react'
import { VitalsChart, type VitalsChartVariant } from '@registry/medkit/vitals-chart/vitals-chart'
import type { VitalPoint } from '@registry/medkit/vitals-chart/vitals-chart'
import { Button } from '@/components/ui/button'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: VitalsChartVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional readings over two days, four-hourly.
const times = [
  '2026-12-11T08:00:00Z',
  '2026-12-11T12:00:00Z',
  '2026-12-11T16:00:00Z',
  '2026-12-11T20:00:00Z',
  '2026-12-12T00:00:00Z',
  '2026-12-12T04:00:00Z',
  '2026-12-12T08:00:00Z',
  '2026-12-12T12:00:00Z',
  '2026-12-12T16:00:00Z',
]
const series = (values: number[]): VitalPoint[] =>
  values.map((value, i) => ({ at: times[i]!, value }))

const heartRate = series([76, 82, 91, 104, 118, 136, 112, 96, 84])
const temperature = series([36.8, 37.2, 37.9, 38.6, 39.1, 38.4, 37.8, 37.3, 36.9])
const spo2 = series([97, 96, 95, 94, 92, 89, 93, 95, 97])
const respiratoryRate = series([14, 16, 18, 22, 26, 31, 24, 20, 16])

export function VitalsChartDemo() {
  const [variant, setVariant] = useState<VitalsChartVariant>('default')
  const [dense, setDense] = useState(false)
  const [showTable, setShowTable] = useState(false)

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
            if (value) setVariant(value as VitalsChartVariant)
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
        <Toggle size="sm" variant="outline" pressed={showTable} onPressedChange={setShowTable}>
          Table
        </Toggle>
      </div>

      <VitalsChart
        kind="heartRate"
        points={heartRate}
        timeZone="UTC"
        variant={variant}
        dense={dense}
        showTable={showTable}
        actions={
          <Button variant="outline" size="sm">
            7 days
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        <VitalsChart
          kind="temperature"
          points={temperature}
          timeZone="UTC"
          variant={variant}
          dense={dense}
          showTable={showTable}
        />
        <VitalsChart
          kind="spo2"
          points={spo2}
          timeZone="UTC"
          variant={variant}
          dense={dense}
          showTable={showTable}
        />
        <VitalsChart
          kind="respiratoryRate"
          points={respiratoryRate}
          timeZone="UTC"
          variant={variant}
          dense={dense}
          showTable={showTable}
        />
        <VitalsChart
          kind="lactate"
          label="Lactate"
          unit="mmol/L"
          range={{ high: 2, criticalHigh: 4 }}
          fractionDigits={1}
          points={series([1.1, 1.4, 2.3, 3.1, 4.4, 3.6, 2.8, 1.9, 1.3])}
          timeZone="UTC"
          variant={variant}
          dense={dense}
          showTable={showTable}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <VitalsChart kind="glucose" points={[]} variant={variant} dense={dense} />
        <VitalsChart kind="glucose" points={[]} variant={variant} dense={dense} loading />
      </div>
    </div>
  )
}
