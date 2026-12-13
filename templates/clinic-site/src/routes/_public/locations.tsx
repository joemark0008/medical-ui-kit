import { createFileRoute } from '@tanstack/react-router'
import { LocationsPage } from '@/feature/locations'
import { getLocations } from '@/feature/locations/operations'

export const Route = createFileRoute('/_public/locations')({
  loader: () => getLocations(),
  component: Page,
})

function Page() {
  return <LocationsPage locations={Route.useLoaderData()} />
}
