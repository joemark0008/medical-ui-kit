// The data layer. Every page talks to these functions and nothing else, so a real backend
// replaces this folder: keep the signatures, swap the bodies for fetch() calls to your API,
// and delete src/data/. The records are the MedKit types from @/lib/medkit (plus the vitals
// types from @/components/vitals-card), so the components keep working unchanged.
import type { PatientTablePatient } from '@/components/patient-table'
import type { VitalReading } from '@/components/vitals-card'
import {
  dayKey,
  matchPatients,
  type Appointment,
  type ConsentFormValues,
  type IntakeFormValues,
  type Stat,
  type Task,
} from '@/lib/medkit'
import { chartFor, type Chart } from '@/data/charts'
import { timeZone } from '@/data/clinic'
import { patients as seedPatients } from '@/data/patients'
import {
  appointments as seedAppointments,
  overviewStats,
  tasks as seedTasks,
} from '@/data/schedule'

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const LATENCY = 150

// In-memory state; lost on reload, which is what a starter wants.
const patients = [...seedPatients]
const appointments = [...seedAppointments]
const tasks = [...seedTasks]
const consents: { patientId: string; values: ConsentFormValues }[] = []
const vitalsRecorded: { patientId: string; readings: VitalReading[]; takenAt: string }[] = []

export async function listPatients(
  options: { query?: string } = {},
): Promise<PatientTablePatient[]> {
  await sleep(LATENCY)
  const query = options.query?.trim() ?? ''
  return query ? matchPatients(patients, query) : [...patients]
}

export async function getPatient(id: string): Promise<PatientTablePatient | undefined> {
  await sleep(LATENCY)
  return patients.find((p) => p.id === id)
}

export interface PatientChart {
  patient: PatientTablePatient
  chart: Chart
}

export async function getChart(id: string): Promise<PatientChart | undefined> {
  await sleep(LATENCY)
  const patient = patients.find((p) => p.id === id)
  if (!patient) return undefined
  const chart = chartFor(id)
  const recorded = vitalsRecorded.filter((v) => v.patientId === id).at(-1)
  return {
    patient,
    chart: recorded
      ? { ...chart, vitals: recorded.readings, vitalsTakenAt: recorded.takenAt }
      : chart,
  }
}

export async function listAppointments(options: { date: string }): Promise<Appointment[]> {
  await sleep(LATENCY)
  return appointments.filter((a) => dayKey(a.start, timeZone) === options.date)
}

export async function listTasks(): Promise<Task[]> {
  await sleep(LATENCY)
  return [...tasks]
}

export async function setTaskDone(id: string, done: boolean): Promise<void> {
  await sleep(LATENCY)
  const task = tasks.find((t) => t.id === id)
  if (!task) return
  task.status = done ? 'done' : 'pending'
  task.completedAt = done ? new Date().toISOString() : undefined
}

export interface Overview {
  stats: Stat[]
  appointments: Appointment[]
  tasks: Task[]
}

export async function getOverview(date: string): Promise<Overview> {
  const [todays, allTasks] = await Promise.all([listAppointments({ date }), listTasks()])
  return { stats: overviewStats, appointments: todays, tasks: allTasks }
}

/** Creates a patient from the intake form and returns it. */
export async function createIntake(values: IntakeFormValues): Promise<PatientTablePatient> {
  await sleep(LATENCY * 2)
  const id = `p${String(patients.length + 1).padStart(2, '0')}`
  const patient: PatientTablePatient = {
    id,
    name: values.name,
    mrn: `MRN-${String(200 + patients.length).padStart(5, '0')}`,
    dateOfBirth: values.dateOfBirth,
    sex: values.sex,
    allergies: values.noKnownAllergies
      ? []
      : values.allergies
        ? values.allergies
            .split(/[,\n]/)
            .map((s) => s.trim())
            .filter(Boolean)
        : undefined,
    status: 'active',
  }
  patients.push(patient)
  return patient
}

export async function recordVitals(
  patientId: string,
  readings: VitalReading[],
  takenAt: string,
): Promise<void> {
  await sleep(LATENCY * 2)
  vitalsRecorded.push({ patientId, readings, takenAt })
}

export async function recordConsent(patientId: string, values: ConsentFormValues): Promise<void> {
  await sleep(LATENCY * 2)
  consents.push({ patientId, values })
}
