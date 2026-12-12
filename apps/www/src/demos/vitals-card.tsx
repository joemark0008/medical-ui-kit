import { VitalsCard, type VitalReading } from '@registry/medkit/vitals-card/vitals-card'
import { Button } from '@/components/ui/button'

// Fictional readings.
const takenAt = '2026-12-12T08:30:00Z'

const vitals: VitalReading[] = [
  {
    kind: 'bloodPressure',
    value: { systolic: 148, diastolic: 92 },
    previous: { systolic: 140, diastolic: 94 },
    takenAt,
  },
  { kind: 'heartRate', value: 104, previous: 92, history: [78, 82, 88, 90, 92, 104], takenAt },
  { kind: 'respiratoryRate', value: 18, previous: 18, history: [16, 16, 18, 17, 18, 18], takenAt },
  {
    kind: 'temperature',
    value: 38.4,
    previous: 37.9,
    history: [36.8, 37.1, 37.4, 37.9, 38.4],
    takenAt,
  },
  { kind: 'spo2', value: 89, previous: 93, history: [97, 96, 95, 93, 89], takenAt },
  { kind: 'glucose', value: 112, previous: 104, takenAt },
  { kind: 'painScore', value: 2, previous: 5, takenAt },
  { kind: 'weight', value: 64.5, previous: 65.2, takenAt: '2026-12-10T09:00:00Z' },
  { kind: 'bmi', value: 23.1, takenAt: '2026-12-10T09:00:00Z' },
]

export function VitalsCardDemo() {
  return (
    <VitalsCard
      vitals={vitals}
      takenAt={takenAt}
      actions={
        <Button variant="outline" size="sm">
          Record
        </Button>
      }
    />
  )
}
