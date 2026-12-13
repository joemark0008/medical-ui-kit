import { useState } from 'react'
import { GrowthChart, type GrowthChartVariant } from '@registry/medkit/growth-chart/growth-chart'
import type { GrowthCurve, GrowthMeasurement, GrowthReference } from '@registry/medkit/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: GrowthChartVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

/*
 * Illustrative demo curves: smooth shapes that look like a growth reference without being
 * one. MedKit ships no WHO or CDC tables; an application supplies its own reference.
 */
const source = 'Illustrative demo curves (not a clinical reference)'
const ages = Array.from({ length: 37 }, (_, i) => i)

function curves(median: (m: number) => number, spread: [number, number]): GrowthCurve[] {
  const [inner, outer] = spread
  const factor: Record<number, number> = {
    3: 1 - outer,
    15: 1 - inner,
    50: 1,
    85: 1 + inner,
    97: 1 + outer,
  }
  return [3, 15, 50, 85, 97].map((percentile) => ({
    percentile,
    points: ages.map((ageMonths) => ({
      ageMonths,
      value: Math.round(median(ageMonths) * factor[percentile]! * 100) / 100,
    })),
  }))
}

const references: GrowthReference[] = [
  {
    measure: 'weight',
    sex: 'female',
    source,
    curves: curves((m) => 3.4 + 6.8 * (1 - Math.exp(-m / 7)) + 0.12 * m, [0.11, 0.21]),
    ageRange: [0, 36],
  },
  {
    measure: 'length',
    sex: 'female',
    source,
    curves: curves((m) => 50 + 26 * (1 - Math.exp(-m / 9)) + 0.45 * m, [0.035, 0.065]),
    ageRange: [0, 36],
  },
  {
    measure: 'headCircumference',
    sex: 'female',
    source,
    curves: curves((m) => 34.5 + 10.5 * (1 - Math.exp(-m / 6)) + 0.06 * m, [0.025, 0.045]),
    ageRange: [0, 36],
  },
]

// Fictional child, measured at well visits.
const measurements: Partial<
  Record<'weight' | 'length' | 'headCircumference', GrowthMeasurement[]>
> = {
  weight: [
    { ageMonths: 0, value: 3.3, takenAt: '2025-12-02' },
    { ageMonths: 1, value: 4.2, takenAt: '2026-01-05' },
    { ageMonths: 2, value: 5.1, takenAt: '2026-02-03' },
    { ageMonths: 4, value: 6.4, takenAt: '2026-04-06' },
    { ageMonths: 6, value: 7.3, takenAt: '2026-06-01', note: 'Started solids' },
    { ageMonths: 9, value: 8.4, takenAt: '2026-09-07' },
    { ageMonths: 12, value: 9.4, takenAt: '2026-12-01' },
  ],
  length: [
    { ageMonths: 0, value: 49.5, takenAt: '2025-12-02' },
    { ageMonths: 2, value: 57, takenAt: '2026-02-03' },
    { ageMonths: 4, value: 62.5, takenAt: '2026-04-06' },
    { ageMonths: 6, value: 66, takenAt: '2026-06-01' },
    { ageMonths: 9, value: 70.5, takenAt: '2026-09-07' },
    { ageMonths: 12, value: 74, takenAt: '2026-12-01' },
  ],
  headCircumference: [
    { ageMonths: 0, value: 34, takenAt: '2025-12-02' },
    { ageMonths: 2, value: 38.5, takenAt: '2026-02-03' },
    { ageMonths: 6, value: 43, takenAt: '2026-06-01' },
    { ageMonths: 12, value: 45.5, takenAt: '2026-12-01' },
  ],
}

export function GrowthChartDemo() {
  const [variant, setVariant] = useState<GrowthChartVariant>('default')
  const [dense, setDense] = useState(false)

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
            if (value) setVariant(value as GrowthChartVariant)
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

      <GrowthChart
        measurements={measurements}
        references={references}
        measure="weight"
        variant={variant}
        dense={dense}
      />

      <div className="grid gap-4 md:grid-cols-2">
        <GrowthChart
          measurements={measurements.length ?? []}
          reference={references[1]!}
          ageRange={[0, 18]}
          variant={variant}
          dense
        />
        <GrowthChart measurements={[]} reference={references[0]!} variant={variant} dense={dense} />
        <GrowthChart
          measurements={[]}
          reference={references[0]!}
          variant={variant}
          dense={dense}
          loading
        />
      </div>
    </div>
  )
}
