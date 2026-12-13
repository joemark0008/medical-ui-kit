// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { practitioners } from '@/data/site'
import type { Practitioner } from '@/lib/medkit'

export async function getPractitioners(): Promise<Practitioner[]> {
  await sleep(100)
  return practitioners
}

export async function getPractitioner(id: string): Promise<Practitioner | undefined> {
  await sleep(100)
  return practitioners.find((practitioner) => practitioner.id === id)
}
