// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { Appointment, Stat, Task } from '@/lib/medkit'
import { overviewStats } from '@/data/schedule'
import { listAppointments } from '@/feature/schedule/operations'
import { listTasks } from '@/feature/tasks/operations'

export interface Overview {
  stats: Stat[]
  appointments: Appointment[]
  tasks: Task[]
}

export async function getOverview(date: string): Promise<Overview> {
  const [todays, allTasks] = await Promise.all([listAppointments({ date }), listTasks()])
  return { stats: overviewStats, appointments: todays, tasks: allTasks }
}
