// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import type { AppointmentRequest } from '@/lib/medkit'

// Static contact details, re-exported so the page never imports src/data.
export { emergencyPhone } from '@/data/site'

/** Replace with a POST to your booking system. The form shows "sent" when this resolves. */
export async function submitAppointmentRequest(request: AppointmentRequest): Promise<void> {
  await sleep(600)
  console.info('appointment request', request)
}
