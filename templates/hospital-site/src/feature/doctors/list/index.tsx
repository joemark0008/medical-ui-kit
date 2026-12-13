import { DoctorDirectory } from '@/components/doctor-directory'
import { PageHeader } from '@/layout/PageHeader'
import { useAsync } from '@/hooks/useAsync'
import { getPractitioners } from '@/feature/doctors/operations'
import { getLocations } from '@/feature/locations/operations'
import { useDocumentTitle } from '@/lib/seo'

export function DoctorsPage() {
  useDocumentTitle('Find a doctor')
  const practitioners = useAsync(getPractitioners, 'practitioners')
  const locations = useAsync(getLocations, 'locations')
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Care"
        title="Find a doctor"
        intro="Search by name, specialty or language, and narrow the list by site, gender or whether the doctor is accepting new patients."
      />
      <DoctorDirectory
        practitioners={practitioners ?? []}
        locations={locations ?? []}
        title="Doctors"
        headingLevel={2}
        columns={3}
        pageSize={9}
      />
    </div>
  )
}
