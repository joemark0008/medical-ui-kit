import { createFileRoute } from '@tanstack/react-router'
import { LocationList } from '@/components/location-card'
import { OpeningHoursCard } from '@/components/opening-hours'
import { PageHeading, Section } from '@/components/section'
import { getLocations } from '@/api/site'
import { mainHours } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/locations')({
  loader: () => getLocations(),
  component: LocationsPage,
})

function LocationsPage() {
  useDocumentTitle('Hours and locations')
  const locations = Route.useLoaderData()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Visit us"
        title="Hours and locations"
        intro="Two clinics in Quezon City. Both take walk-ins during opening hours; appointments are seen first."
      />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <OpeningHoursCard hours={mainHours} title="Rizal Avenue hours" />
        <LocationList locations={locations} layout="horizontal" />
      </div>
    </Section>
  )
}
