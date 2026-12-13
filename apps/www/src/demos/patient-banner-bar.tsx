import { PatientBannerBar } from '@registry/medkit/patient-banner-bar/patient-banner-bar'
import { MoreHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'

// Fictional patients.
export function PatientBannerBarDemo() {
  return (
    <div className="flex flex-col gap-4">
      <PatientBannerBar
        patient={{
          name: 'Maria Clara Santos',
          mrn: 'MRN-00042',
          dateOfBirth: '1990-04-12',
          sex: 'female',
          status: 'admitted',
          allergies: ['Penicillin', 'Latex'],
        }}
        actions={
          <>
            <Button variant="outline" size="sm">
              Open chart
            </Button>
            <Button variant="ghost" size="icon-sm" aria-label="More actions">
              <MoreHorizontal data-icon="inline-start" />
            </Button>
          </>
        }
      />
      <PatientBannerBar
        variant="muted"
        dense
        patient={{
          name: 'Juan Dela Cruz',
          mrn: 'MRN-00117',
          dateOfBirth: '2025-03-20',
          sex: 'male',
          allergies: [],
        }}
      />
      <div className="max-w-sm">
        <PatientBannerBar
          patient={{
            name: 'Ana Reyes-Villanueva',
            mrn: 'MRN-00305',
            dateOfBirth: '1958-11-02',
            sex: 'female',
            allergies: ['Sulfonamides', 'Iodinated contrast', 'Peanuts'],
          }}
          actions={
            <Button variant="outline" size="sm">
              Open
            </Button>
          }
        />
      </div>
      <PatientBannerBar loading patient={{ name: '', mrn: '', dateOfBirth: '2000-01-01' }} />
    </div>
  )
}
