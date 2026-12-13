// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// Shared by the patient list and the vitals and consent pages.
import type { PatientTablePatient } from '@/components/patient-table'
import { matchPatients } from '@/lib/medkit'
import { LATENCY, sleep } from '@/data/delay'
import { patients } from '@/data/store'

export async function listPatients(
  options: { query?: string } = {},
): Promise<PatientTablePatient[]> {
  await sleep(LATENCY)
  const query = options.query?.trim() ?? ''
  return query ? matchPatients(patients, query) : [...patients]
}

export async function getPatient(id: string): Promise<PatientTablePatient | undefined> {
  await sleep(LATENCY)
  return patients.find((p) => p.id === id)
}
