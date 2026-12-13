// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { AppointmentRequest } from '@/lib/medkit'
import { sleep } from '@/data/delay'

// Static clinic facts the page shows, re-exported so pages never import src/data.
export { emergencyPhone } from '@/data/site'

/**
 * Sends a booking request. Replace the body with a call to your endpoint, for example
 * `await fetch('/api/appointment-requests', { method: 'POST', body: JSON.stringify(request) })`,
 * and throw on a non-OK response so the form shows its error state.
 */
export async function submitAppointmentRequest(request: AppointmentRequest): Promise<void> {
  await sleep(600)
  console.info('appointment request', request)
}
