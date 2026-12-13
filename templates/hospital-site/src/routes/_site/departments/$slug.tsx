import { createFileRoute, notFound } from '@tanstack/react-router'
import { DoctorCard } from '@/components/doctor-card'
import { LocationCard } from '@/components/location-card'
import { PageHeader } from '@/components/page-header'
import { ServiceGrid } from '@/components/service-grid'
import { Button } from '@/components/ui/button'
import { getDepartment, getLocations, getPractitioners } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/departments/$slug')({
  loader: async ({ params }) => {
    const [department, practitioners, locations] = await Promise.all([
      getDepartment(params.slug),
      getPractitioners(),
      getLocations(),
    ])
    if (!department) throw notFound()
    const names = new Set(department.services.map((service) => service.name))
    return {
      department,
      doctors: practitioners.filter((p) => p.specialties.some((s) => names.has(s))),
      locations,
    }
  },
  component: DepartmentPage,
})

function DepartmentPage() {
  const { department, doctors, locations } = Route.useLoaderData()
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
