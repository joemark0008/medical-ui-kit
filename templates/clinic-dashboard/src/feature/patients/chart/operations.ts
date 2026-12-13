// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// The records are the MedKit types from `@/lib/medkit` (plus the vitals types from
// `@/components/vitals-card`), so the components need no change.
import type { PatientTablePatient } from '@/components/patient-table'
import { chartFor, type Chart } from '@/data/charts'
import { LATENCY, sleep } from '@/data/delay'
import { patients, vitalsRecorded } from '@/data/store'

export type { Chart }

export interface PatientChart {
  patient: PatientTablePatient
  chart: Chart
}

export async function getChart(id: string): Promise<PatientChart | undefined> {
  await sleep(LATENCY)
  const patient = patients.find((p) => p.id === id)
  if (!patient) return undefined
  const chart = chartFor(id)
  const recorded = vitalsRecorded.filter((v) => v.patientId === id).at(-1)
  return {
    patient,
    chart: recorded
      ? { ...chart, vitals: recorded.readings, vitalsTakenAt: recorded.takenAt }
      : chart,
  }
}
