// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// Shared by the patient list and every chart section.
import { matchPatients } from '@/lib/medkit'
import { sleep } from '@/data/delay'
import { inpatients, type Inpatient } from '@/data/patients'

export type { Inpatient }

export async function listPatients(
  options: { query?: string; wardId?: string } = {},
): Promise<Inpatient[]> {
  await sleep(150)
  let list = inpatients
  if (options.wardId) list = list.filter((p) => p.wardId === options.wardId)
  if (options.query?.trim()) list = matchPatients(list, options.query) as Inpatient[]
  return list
}

export async function getPatient(id: string): Promise<Inpatient | undefined> {
  await sleep(100)
  return inpatients.find((p) => p.id === id)
}
