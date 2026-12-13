import { LocationList } from '@/components/location-card'
import { OpeningHoursCard } from '@/components/opening-hours'
import { PageHeading, Section } from '@/components/section'
import { mainHours } from '@/feature/locations/operations'
import { useDocumentTitle } from '@/lib/seo'
import type { Location } from '@/lib/medkit'

export function LocationsPage({ locations }: { locations: Location[] }) {
  useDocumentTitle('Hours and locations')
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
