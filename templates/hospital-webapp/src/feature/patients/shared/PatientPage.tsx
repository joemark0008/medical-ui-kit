// Loads a patient and wraps a chart page in the frame with the patient sidebar.
import { useEffect, useState, type ReactNode } from 'react'
import { PageLoading, PageMessage } from '@/components/page-state'
import { AppLayout } from '@/layout/AppLayout'
import { getPatient, type Inpatient } from '@/feature/patients/operations'

interface PatientPageProps {
  id: string
  section: 'chart' | 'vitals' | 'discharge' | 'consent'
  title: string
  actions?: ReactNode
  children: (patient: Inpatient) => ReactNode
}

/**
 * Patients already loaded, by id. Each chart section is its own route, so moving between them
 * remounts this component; starting from the cached patient keeps the patient sidebar in place
 * instead of flashing the main menu while the patient reloads.
 */
const loaded = new Map<string, Inpatient | undefined>()

export function PatientPage({ id, section, title, actions, children }: PatientPageProps) {
  const [state, setState] = useState<{ id: string; patient: Inpatient | undefined } | null>(() =>
    loaded.has(id) ? { id, patient: loaded.get(id) } : null,
  )
  useEffect(() => {
    let live = true
    void getPatient(id).then((patient) => {
      loaded.set(id, patient)
      if (live) setState({ id, patient })
    })
    return () => {
      live = false
    }
  }, [id])
  const patient = state?.id === id ? state.patient : undefined
  return (
    <AppLayout
      title={patient ? `${patient.name} · ${title}` : title}
      crumbs={[
        { label: 'Patients', href: '/patients' },
        { label: patient?.name ?? '…' },
        { label: title },
      ]}
      patient={patient}
      activeId={section}
      actions={actions}
    >
      {state === null ? (
        <PageLoading />
      ) : patient ? (
        children(patient)
      ) : (
        <PageMessage>Patient not found.</PageMessage>
      )}
    </AppLayout>
  )
}
