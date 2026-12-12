import { PatientBanner } from '@registry/medkit/patient-banner/patient-banner'
import { Button } from '@/components/ui/button'

// Fictional patients.
export function PatientBannerDemo() {
  return (
    <div className="flex flex-col gap-4">
      <PatientBanner
        patient={{
          name: 'Maria Clara Santos',
          mrn: 'MRN-00042',
          dateOfBirth: '1990-04-12',
          sex: 'female',
          allergies: ['Penicillin', 'Latex'],
        }}
        actions={
          <Button variant="outline" size="sm">
            Edit
          </Button>
        }
      />
      <PatientBanner
        patient={{
          name: 'Juan Dela Cruz',
          mrn: 'MRN-00117',
          dateOfBirth: '2025-03-20',
          sex: 'male',
          allergies: [],
        }}
      />
    </div>
  )
}
