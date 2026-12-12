import { VitalsCard, type VitalReading } from '@registry/medkit/vitals-card/vitals-card'
import { Button } from '@/components/ui/button'

// Fictional readings.
const takenAt = '2026-12-12T08:30:00Z'

const vitals: VitalReading[] = [
  { kind: 'bloodPressure', value: { systolic: 148, diastolic: 92 }, takenAt },
  { kind: 'heartRate', value: 104, takenAt },
  { kind: 'respiratoryRate', value: 18, takenAt },
  { kind: 'temperature', value: 38.4, takenAt },
  { kind: 'spo2', value: 89, takenAt },
  { kind: 'glucose', value: 112, takenAt },
  { kind: 'painScore', value: 2, takenAt },
  { kind: 'weight', value: 64.5, takenAt: '2026-12-10T09:00:00Z' },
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
