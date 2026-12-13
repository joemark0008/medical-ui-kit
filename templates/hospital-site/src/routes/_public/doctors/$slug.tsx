import { createFileRoute, notFound } from '@tanstack/react-router'
import { DoctorPage } from '@/feature/doctors/detail'
import { getPractitioner } from '@/feature/doctors/operations'
import { getLocations } from '@/feature/locations/operations'

export const Route = createFileRoute('/_public/doctors/$slug')({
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
  component: Page,
})

function Page() {
  const { practitioner, locations } = Route.useLoaderData()
  return <DoctorPage practitioner={practitioner} locations={locations} />
}
