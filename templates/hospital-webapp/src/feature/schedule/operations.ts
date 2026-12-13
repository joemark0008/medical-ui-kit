// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { Appointment, ScheduleResource } from '@/lib/medkit'
import { sleep } from '@/data/delay'
import { resources, scheduleByDay } from '@/data/schedule'

export async function listSchedule(options: {
  date: string
}): Promise<{ resources: ScheduleResource[]; appointments: Appointment[] }> {
  await sleep(150)
  return { resources, appointments: scheduleByDay[options.date] ?? [] }
}
