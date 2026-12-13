// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// Also used by the overview.
import { dayKey, type Appointment } from '@/lib/medkit'
import { timeZone } from '@/constants/demo'
import { LATENCY, sleep } from '@/data/delay'
import { appointments } from '@/data/store'

/** The schedule's columns: the clinicians and rooms. */
export { resources } from '@/data/people'

export async function listAppointments(options: { date: string }): Promise<Appointment[]> {
  await sleep(LATENCY)
  return appointments.filter((a) => dayKey(a.start, timeZone) === options.date)
}
