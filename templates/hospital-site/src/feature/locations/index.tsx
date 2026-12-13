import { LocationList } from '@/components/location-card'
import { PageHeader } from '@/layout/PageHeader'
import { useAsync } from '@/hooks/useAsync'
import { getLocations } from '@/feature/locations/operations'
import { useDocumentTitle } from '@/lib/seo'

export function LocationsPage() {
  useDocumentTitle('Locations')
  const locations = useAsync(getLocations, 'locations')
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Visit us"
        title="Locations"
        intro="Address, hours, parking and transport for each site. The emergency department is at the main campus only."
      />
      <LocationList locations={locations ?? []} layout="horizontal" className="gap-6" />
    </div>
  )
}
