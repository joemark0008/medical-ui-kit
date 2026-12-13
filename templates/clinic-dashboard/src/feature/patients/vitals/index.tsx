import { useNavigate } from '@tanstack/react-router'
import { AppLayout } from '@/layout/AppLayout'
import { PageState } from '@/components/page-state'
import { PatientBanner } from '@/components/patient-banner'
import { Button } from '@/components/ui/button'
import { VitalsEntryForm } from '@/components/vitals-entry'
import { demoNow } from '@/constants/demo'
import { useAsync } from '@/hooks/useAsync'
import { getPatient } from '@/feature/patients/operations'
import { recordVitals } from '@/feature/patients/vitals/operations'

export function VitalsPage({ id }: { id: string }) {
  const navigate = useNavigate()
  const patient = useAsync(() => getPatient(id), `patient:${id}`)

  return (
    <AppLayout
      title="Record vitals"
      crumbs={[
        { label: 'Patients', href: '/patients' },
        { label: patient.data?.name ?? '…', href: `/patients/${id}` },
        { label: 'Record vitals' },
      ]}
      actions={
        <Button
          size="sm"
          variant="outline"
          onClick={() => navigate({ to: '/patients/$id', params: { id } })}
        >
          Back to chart
        </Button>
      }
    >
      {patient.loading && !patient.data ? <PageState>Loading…</PageState> : null}
      {patient.data ? (
        <div className="flex max-w-3xl flex-col gap-4">
          <PatientBanner patient={patient.data} now={demoNow} />
          <VitalsEntryForm
            kinds={[
              'bloodPressure',
              'heartRate',
              'respiratoryRate',
              'temperature',
              'spo2',
              'weight',
            ]}
            onSubmit={(readings, meta) => recordVitals(id, readings, meta.takenAt)}
          />
        </div>
      ) : null}
    </AppLayout>
  )
}
