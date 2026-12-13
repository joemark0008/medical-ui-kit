// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { ConsentFormValues } from '@/lib/medkit'
import { LATENCY, sleep } from '@/data/delay'
import { consents } from '@/data/store'

export async function recordConsent(patientId: string, values: ConsentFormValues): Promise<void> {
  await sleep(LATENCY * 2)
  consents.push({ patientId, values })
}
