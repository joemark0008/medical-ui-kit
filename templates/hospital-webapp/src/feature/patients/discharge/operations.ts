// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { DischargeSummaryRecord } from '@/lib/medkit'
import { demoNow } from '@/constants/demo'
import { dischargeSummaries } from '@/data/charts'
import { sleep } from '@/data/delay'
import { inpatients } from '@/data/patients'

export async function getDischargeSummary(patientId: string): Promise<DischargeSummaryRecord> {
  await sleep(150)
  const found = dischargeSummaries.find((d) => d.patient?.id === patientId)
  if (found) return found
  const p = inpatients.find((x) => x.id === patientId)
  return {
    id: `draft-${patientId}`,
    patient: p,
    admittedAt: p?.admittedAt ?? demoNow,
    dischargedAt: demoNow,
    attending: p?.attending ?? '',
    service: p?.service,
    disposition: 'home',
    primaryDiagnosis: 'To be completed',
    hospitalCourse: 'To be completed by the discharging clinician.',
    status: 'draft',
  }
}
