// In-memory state behind the mock operations in `src/feature/*/operations.ts`; lost on reload,
// which is what a starter wants. Delete with the rest of `src/data/` once the operations call a
// real backend.
import type { VitalReading } from '@/components/vitals-card'
import type { ConsentFormValues } from '@/lib/medkit'
import { patients as seedPatients } from '@/data/patients'
import { appointments as seedAppointments, tasks as seedTasks } from '@/data/schedule'

export const patients = [...seedPatients]
export const appointments = [...seedAppointments]
export const tasks = [...seedTasks]
export const consents: { patientId: string; values: ConsentFormValues }[] = []
export const vitalsRecorded: { patientId: string; readings: VitalReading[]; takenAt: string }[] = []
