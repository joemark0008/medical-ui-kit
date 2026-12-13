import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { AppShell } from '@/components/app-shell'
import { ConsentForm } from '@/components/consent-form'
import { PageState } from '@/components/page-state'
import { PatientBanner } from '@/components/patient-banner'
import { Button } from '@/components/ui/button'
import { getPatient, recordConsent } from '@/api'
import { demoNow } from '@/data/schedule'
import { useAsync } from '@/lib/use-async'

export const Route = createFileRoute('/_app/patients/$id/consent')({ component: ConsentPage })

// Wording is the clinic's own; these are placeholders to replace.
const statements = [
  { id: 'explained', text: 'The procedure, its benefits and its risks have been explained to me.' },
  {
    id: 'alternatives',
    text: 'I understand the alternatives, including not having the procedure.',
  },
  { id: 'questions', text: 'I have had the chance to ask questions and they were answered.' },
  {
    id: 'teaching',
    text: 'Photographs of the procedure may be used for teaching.',
    required: false,
  },
]

function ConsentPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  const patient = useAsync(() => getPatient(id), `patient:${id}`)

  return (
    <AppShell
      title="Consent"
      crumbs={[
        { label: 'Patients', href: '/patients' },
        { label: patient.data?.name ?? '…', href: `/patients/${id}` },
        { label: 'Consent' },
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
          <ConsentForm
            title="Consent to a minor procedure"
            procedure="Removal of a skin lesion under local anaesthetic"
            clinician="Dr. Ana Reyes"
            description="This consent covers the procedure named above, the local anaesthetic used for it and the care of the wound afterwards. You can withdraw your consent at any time before the procedure starts."
            statements={statements}
            showWitness
            now={demoNow}
            onSubmit={(values) => recordConsent(id, values)}
          />
        </div>
      ) : null}
    </AppShell>
  )
}
