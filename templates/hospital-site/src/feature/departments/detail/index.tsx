import { DoctorCard } from '@/components/doctor-card'
import { LocationCard } from '@/components/location-card'
import { PageHeader } from '@/layout/PageHeader'
import { ServiceGrid } from '@/components/service-grid'
import { Button } from '@/components/ui/button'
import type { Location, Practitioner, ServiceGroup } from '@/lib/medkit'
import { useDocumentTitle } from '@/lib/seo'

export function DepartmentPage({
  department,
  doctors,
  locations,
}: {
  department: ServiceGroup
  doctors: Practitioner[]
  locations: Location[]
}) {
  useDocumentTitle(department.department)
  const main = locations.find((location) => location.primary) ?? locations[0]
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Department"
        title={department.department}
        intro={`${department.services.length} services. Consultations are by appointment; call the main number or request one online.`}
        actions={
          <Button asChild>
            <a href="/appointments">Request an appointment</a>
          </Button>
        }
      />
      <ServiceGrid services={department.services} title="Services" columns={3} variant="plain" />
      <section aria-labelledby="dept-doctors" className="mt-12">
        <h2 id="dept-doctors" className="text-2xl font-semibold tracking-tight">
          Doctors
        </h2>
        {doctors.length ? (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((practitioner) => (
              <li key={practitioner.id}>
                <DoctorCard practitioner={practitioner} locations={locations} headingLevel={3} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground mt-4">
            Doctors in this department are listed in the directory. Call the main number to be
            referred.
          </p>
        )}
      </section>
      {main ? (
        <section aria-labelledby="dept-where" className="mt-12">
          <h2 id="dept-where" className="mb-6 text-2xl font-semibold tracking-tight">
            Where to go
          </h2>
          <LocationCard location={main} showMap={false} layout="horizontal" />
        </section>
      ) : null}
    </div>
  )
}
