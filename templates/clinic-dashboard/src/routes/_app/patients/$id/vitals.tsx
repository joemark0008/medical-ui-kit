import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AppShell } from '@/components/app-shell'
import { PageState } from '@/components/page-state'
import { PatientBanner } from '@/components/patient-banner'
import { Button } from '@/components/ui/button'
import { VitalsEntryForm } from '@/components/vitals-entry'
import { getPatient, recordVitals } from '@/api'
import { demoNow } from '@/data/schedule'
import { useAsync } from '@/lib/use-async'

export const Route = createFileRoute('/_app/patients/$id/vitals')({ component: VitalsPage })

function VitalsPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const patient = useAsync(() => getPatient(id), `patient:${id}`)

  return (
    <AppShell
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
    </AppShell>
  )
}
