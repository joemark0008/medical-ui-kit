// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { VitalReading } from '@/components/vitals-card'
import { chartFor } from '@/data/charts'
import { sleep } from '@/data/delay'

export async function recordVitals(patientId: string, readings: VitalReading[]): Promise<void> {
  await sleep(300)
  const chart = chartFor(patientId)
  chart.vitals = readings.map((r) => ({
    ...r,
    previous: chart.vitals.find((v) => v.kind === r.kind)?.value,
  }))
  chart.vitalsTakenAt = String(readings[0]?.takenAt ?? new Date().toISOString())
}
