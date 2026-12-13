// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { VitalReading } from '@/components/vitals-card'
import { LATENCY, sleep } from '@/data/delay'
import { vitalsRecorded } from '@/data/store'

export async function recordVitals(
  patientId: string,
  readings: VitalReading[],
  takenAt: string,
): Promise<void> {
  await sleep(LATENCY * 2)
  vitalsRecorded.push({ patientId, readings, takenAt })
}
