// Mock operations: swap the bodies for your backend calls and keep the names and return types.
// The records are the MedKit types from `@/lib/medkit`, so the components need no change.
import type { Bed, Stat, Task } from '@/lib/medkit'
import { dayKey } from '@/lib/medkit'
import { demoNow } from '@/constants/demo'
import { bedsByWard } from '@/data/beds'
import { sleep } from '@/data/delay'
import { inpatients, wards, type Ward } from '@/data/patients'
import { tasksByWard } from '@/data/tasks'

export type { Ward }

export async function listWards(): Promise<Ward[]> {
  await sleep(150)
  return wards
}

export interface WardOverview {
  ward: Ward
  stats: Stat[]
  beds: Bed[]
  tasks: Task[]
}

export async function getWardOverview(wardId: string): Promise<WardOverview> {
  await sleep(150)
  const ward = wards.find((w) => w.id === wardId) ?? wards[0]!
  const beds = bedsByWard[ward.id] ?? []
  const tasks = tasksByWard[ward.id] ?? []
  const occupied = beds.filter((b) => b.patient).length
  const free = beds.filter((b) => !b.patient && (b.status ?? 'empty') === 'empty').length
  const overdue = tasks.filter(
    (t) => t.status !== 'done' && t.due && new Date(t.due) < demoNow,
  ).length
  const stats: Stat[] = [
    {
      id: 'occupancy',
      label: 'Occupancy',
      value: `${occupied}/${beds.length}`,
      hint: `${free} free`,
      tone: free === 0 ? 'abnormal' : 'neutral',
    },
    {
      id: 'admissions',
      label: 'Admissions today',
      value: inpatients.filter(
        (p) => p.wardId === ward.id && dayKey(p.admittedAt, 'Asia/Manila') === '2026-12-12',
      ).length,
      deltaLabel: 'since midnight',
    },
    {
      id: 'discharges',
      label: 'Planned discharges',
      value: ward.id === 'medical' ? 2 : 1,
      hint: 'Before 14:00',
    },
    {
      id: 'tasks',
      label: 'Tasks overdue',
      value: overdue,
      tone: overdue > 0 ? 'critical' : 'normal',
      trend: 'down',
      hint: `${tasks.filter((t) => t.status !== 'done').length} open`,
    },
  ]
  return { ward, stats, beds, tasks }
}

export async function listBeds(wardId: string): Promise<Bed[]> {
  await sleep(150)
  return bedsByWard[wardId] ?? []
}
