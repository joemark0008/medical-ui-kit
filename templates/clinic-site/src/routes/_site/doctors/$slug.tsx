import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { CalendarCheck } from 'lucide-react'
import { DoctorCard } from '@/components/doctor-card'
import { LocationList } from '@/components/location-card'
import { Section } from '@/components/section'
import { Button } from '@/components/ui/button'
import { getLocations, getPractitioner } from '@/api/site'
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
    <Section className="flex flex-col gap-8">
      <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
        <Link to="/doctors" className="underline-offset-4 hover:underline">
          Doctors
        </Link>
        <span aria-hidden="true"> / </span>
        <span>{practitioner.name}</span>
      </nav>
      <DoctorCard
        practitioner={practitioner}
        locations={locations}
        headingLevel={2}
        layout="horizontal"
        variant="plain"
        actions={
          <Button asChild>
            <Link to="/book" search={{ doctor: practitioner.id }}>
              <CalendarCheck aria-hidden="true" />
              Book with {practitioner.name.replace(/^Dr\.?\s+/, 'Dr. ')}
            </Link>
          </Button>
        }
      />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <article className="flex flex-col gap-3">
          <h1 className="text-2xl font-semibold tracking-tight">About {practitioner.name}</h1>
          {practitioner.bio ? <p className="text-base leading-7">{practitioner.bio}</p> : null}
          {practitioner.specialties.length ? (
            <p className="text-muted-foreground text-sm">
              Specialties: {practitioner.specialties.join(', ')}
            </p>
          ) : null}
          {practitioner.languages?.length ? (
            <p className="text-muted-foreground text-sm">
              Speaks {practitioner.languages.join(', ')}
            </p>
          ) : null}
        </article>
        <section aria-labelledby="doctor-locations" className="flex flex-col gap-3">
          <h2 id="doctor-locations" className="text-lg font-semibold">
            Sees patients at
          </h2>
          <LocationList locations={locations} showMap={false} dense />
        </section>
      </div>
    </Section>
  )
}
