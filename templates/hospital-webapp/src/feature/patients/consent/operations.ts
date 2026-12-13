// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { ConsentFormValues } from '@/lib/medkit'
import { chartFor } from '@/data/charts'
import { sleep } from '@/data/delay'

export async function recordConsent(patientId: string, values: ConsentFormValues): Promise<void> {
  await sleep(300)
  chartFor(patientId).encounters.unshift({
    id: `consent-${Date.now()}`,
    kind: 'note',
    at: new Date().toISOString(),
    title: values.decision === 'consent' ? 'Consent recorded' : 'Consent declined',
    summary: `Signed by ${values.signatureName}`,
    status: 'completed',
  })
}
