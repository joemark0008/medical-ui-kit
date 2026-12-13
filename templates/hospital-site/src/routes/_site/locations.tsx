import { createFileRoute } from '@tanstack/react-router'
import { LocationList } from '@/components/location-card'
import { PageHeader } from '@/components/page-header'
import { useAsync } from '@/components/use-async'
import { getLocations } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/locations')({ component: LocationsPage })

function LocationsPage() {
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
