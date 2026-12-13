import { ConsentForm } from '@/components/consent-form'
import { PatientPage } from '@/feature/patients/shared/PatientPage'
import type { ConsentStatement } from '@/lib/medkit'
import { recordConsent } from '@/feature/patients/consent/operations'

// Fictional statements; the wording of real consent forms comes from the hospital's policy.
const statements: ConsentStatement[] = [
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

export function ConsentPage({ id }: { id: string }) {
  return (
    <PatientPage id={id} section="consent" title="Consent">
      {(patient) => (
        <div className="max-w-3xl">
          <ConsentForm
            title="Consent to procedure"
            procedure="Procedure as discussed with the treating team"
            clinician={patient.attending}
            description="This consent covers the procedure named above and the care around it. You can withdraw your consent at any time before the procedure starts."
            statements={statements}
            showWitness
            showInterpreter
            onSubmit={(values) => recordConsent(patient.id, values)}
          />
        </div>
      )}
    </PatientPage>
  )
}
