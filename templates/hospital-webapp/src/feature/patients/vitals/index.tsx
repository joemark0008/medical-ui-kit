import { useNavigate } from '@tanstack/react-router'
import { PatientPage } from '@/feature/patients/shared/PatientPage'
import { VitalsEntryForm } from '@/components/vitals-entry'
import { recordVitals } from '@/feature/patients/vitals/operations'

export function RecordVitalsPage({ id }: { id: string }) {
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
