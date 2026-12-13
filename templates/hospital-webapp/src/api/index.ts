// The data layer. Every page reads through these async functions and never touches
// `src/data` directly, so a real backend replaces this one folder:
//   - keep the function names and return types;
//   - swap the bodies for `fetch('/api/...')` calls (or your client of choice);
//   - delete `src/data/` once nothing imports it.
// The records are the MedKit types from `@/lib/medkit`, so the components need no change.
import type {
  Appointment,
  Bed,
  ConsentFormValues,
  DischargeSummaryRecord,
  FluidEntry,
  Order,
  Patient,
  ScheduleResource,
  Stat,
  Task,
} from '@/lib/medkit'
import { dayKey, matchPatients } from '@/lib/medkit'
import type { VitalReading } from '@/components/vitals-card'
import { bedsByWard } from '@/data/beds'
import { chartFor, dischargeSummaries, orders, type Chart } from '@/data/charts'
import {
  edArrivals,
  inpatients,
  wards,
  type EdArrival,
  type Inpatient,
  type Ward,
} from '@/data/patients'
import { resources, scheduleByDay } from '@/data/schedule'
import { tasksByWard } from '@/data/tasks'

/** The demo "today": the fictional records are dated around it. */
export const demoNow = new Date('2026-12-12T10:10:00Z')

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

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

export async function listEdArrivals(): Promise<EdArrival[]> {
  await sleep(150)
  return [...edArrivals].sort(
    (a, b) => a.triageLevel - b.triageLevel || a.arrivedAt.localeCompare(b.arrivedAt),
  )
}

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

export async function getChart(id: string): Promise<Chart> {
  await sleep(200)
  return chartFor(id)
}

export async function listOrders(
  options: { patientId?: string } = {},
): Promise<(Order & { patientId: string })[]> {
  await sleep(150)
  return options.patientId ? orders.filter((o) => o.patientId === options.patientId) : orders
}

export async function getDischargeSummary(patientId: string): Promise<DischargeSummaryRecord> {
  await sleep(150)
  const found = dischargeSummaries.find((d) => d.patient?.id === patientId)
  if (found) return found
  const p = inpatients.find((x) => x.id === patientId)
  return {
    id: `draft-${patientId}`,
    patient: p,
    admittedAt: p?.admittedAt ?? demoNow,
    dischargedAt: demoNow,
    attending: p?.attending ?? '',
    service: p?.service,
    disposition: 'home',
    primaryDiagnosis: 'To be completed',
    hospitalCourse: 'To be completed by the discharging clinician.',
    status: 'draft',
  }
}

export async function listSchedule(options: {
  date: string
}): Promise<{ resources: ScheduleResource[]; appointments: Appointment[] }> {
  await sleep(150)
  return { resources, appointments: scheduleByDay[options.date] ?? [] }
}

export async function listTasks(options: { wardId: string }): Promise<Task[]> {
  await sleep(150)
  return tasksByWard[options.wardId] ?? []
}

export async function setTaskDone(wardId: string, taskId: string, done: boolean): Promise<void> {
  await sleep(100)
  const task = (tasksByWard[wardId] ?? []).find((t) => t.id === taskId)
  if (!task) return
  task.status = done ? 'done' : 'pending'
  task.completedAt = done ? new Date().toISOString() : undefined
}

export async function recordVitals(patientId: string, readings: VitalReading[]): Promise<void> {
  await sleep(300)
  const chart = chartFor(patientId)
  chart.vitals = readings.map((r) => ({
    ...r,
    previous: chart.vitals.find((v) => v.kind === r.kind)?.value,
  }))
  chart.vitalsTakenAt = String(readings[0]?.takenAt ?? new Date().toISOString())
}

export async function addFluidEntry(patientId: string, entry: FluidEntry): Promise<void> {
  await sleep(200)
  chartFor(patientId).fluids.push({ ...entry, id: entry.id ?? `f${Date.now()}` })
}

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

export type { Chart, EdArrival, Inpatient, Patient, Ward }
