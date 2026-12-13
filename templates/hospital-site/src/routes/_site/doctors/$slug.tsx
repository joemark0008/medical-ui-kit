import { createFileRoute, notFound } from '@tanstack/react-router'
import { DoctorCard } from '@/components/doctor-card'
import { PageHeader } from '@/components/page-header'
import { Button } from '@/components/ui/button'
import { getLocations, getPractitioner } from '@/api/site'
import { practitionerGenderLabel } from '@/lib/medkit'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/doctors/$slug')({
  loader: async ({ params }) => {
    const [practitioner, locations] = await Promise.all([
      getPractitioner(params.slug),
      getLocations(),
    ])
    if (!practitioner) throw notFound()
    return {
      practitioner,
      locations: locations.filter((l) => practitioner.locationIds?.includes(l.id)),
    }
  },
  component: DoctorPage,
})

function DoctorPage() {
  const { practitioner, locations } = Route.useLoaderData()
  useDocumentTitle(practitioner.name)
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow={practitioner.specialties.join(', ')}
        title={practitioner.name}
        intro={practitioner.title}
        actions={
          <Button asChild>
            <a href={`/appointments?doctor=${practitioner.id}`}>Request an appointment</a>
          </Button>
        }
      />
      <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
        <div>
          <h2 className="text-xl font-semibold">About</h2>
          <p className="mt-3 max-w-2xl leading-7">
            {practitioner.bio ??
              `${practitioner.name} sees patients in ${practitioner.specialties.join(' and ')}.`}
          </p>
          <dl className="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2">
            {practitioner.credentials ? (
              <div>
                <dt className="text-muted-foreground">Credentials</dt>
                <dd>{practitioner.credentials}</dd>
              </div>
            ) : null}
            {practitioner.languages?.length ? (
              <div>
                <dt className="text-muted-foreground">Languages</dt>
                <dd>{practitioner.languages.join(', ')}</dd>
              </div>
            ) : null}
            {practitioner.gender ? (
              <div>
                <dt className="text-muted-foreground">Gender</dt>
                <dd>{practitionerGenderLabel[practitioner.gender]}</dd>
              </div>
            ) : null}
            <div>
              <dt className="text-muted-foreground">Sees patients at</dt>
              <dd>{locations.map((l) => l.name).join(', ') || 'Main campus'}</dd>
            </div>
          </dl>
        </div>
        <DoctorCard
          practitioner={practitioner}
          locations={locations}
          headingLevel={2}
          actions={null}
        />
      </div>
    </div>
  )
}
