import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { recordVitals } from '@/api'
import { PatientPage } from '@/components/patient-page'
import { VitalsEntryForm } from '@/components/vitals-entry'

export const Route = createFileRoute('/_app/patients/$id_/vitals')({ component: VitalsPage })

function VitalsPage() {
  const { id } = Route.useParams()
  const navigate = useNavigate()
  return (
    <PatientPage id={id} section="vitals" title="Record vitals">
      {(patient) => (
        <div className="max-w-3xl">
          <VitalsEntryForm
            kinds={
              patient.paediatric
                ? ['heartRate', 'respiratoryRate', 'temperature', 'spo2', 'weight']
                : undefined
            }
            onSubmit={async (readings) => {
              await recordVitals(patient.id, readings)
              void navigate({ to: '/patients/$id', params: { id } })
            }}
          />
        </div>
      )}
    </PatientPage>
  )
}
