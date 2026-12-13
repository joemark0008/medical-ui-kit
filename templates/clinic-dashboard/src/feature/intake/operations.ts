// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import type { PatientTablePatient } from '@/components/patient-table'
import type { IntakeFormValues } from '@/lib/medkit'
import { LATENCY, sleep } from '@/data/delay'
import { patients } from '@/data/store'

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
