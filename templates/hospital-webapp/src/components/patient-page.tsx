// Loads a patient and wraps a chart page in the frame with the patient sidebar.
import { useEffect, useState, type ReactNode } from 'react'
import { getPatient, type Inpatient } from '@/api'
import { AppFrame } from '@/components/app-frame'
import { PageLoading, PageMessage } from '@/components/page-state'

interface PatientPageProps {
  id: string
  section: 'chart' | 'vitals' | 'discharge' | 'consent'
  title: string
  actions?: ReactNode
  children: (patient: Inpatient) => ReactNode
}

export function PatientPage({ id, section, title, actions, children }: PatientPageProps) {
  const [state, setState] = useState<{ id: string; patient: Inpatient | undefined } | null>(null)
  useEffect(() => {
    let live = true
    void getPatient(id).then((patient) => live && setState({ id, patient }))
    return () => {
      live = false
    }
  }, [id])
  const patient = state?.id === id ? state.patient : undefined
  return (
    <AppFrame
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
    </AppFrame>
  )
}
