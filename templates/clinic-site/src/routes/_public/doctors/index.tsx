import { createFileRoute } from '@tanstack/react-router'
import { DoctorsPage } from '@/feature/doctors/list'
import { getPractitioners } from '@/feature/doctors/operations'
import { getLocations } from '@/feature/locations/operations'

export const Route = createFileRoute('/_public/doctors/')({
  loader: async () => {
    const [practitioners, locations] = await Promise.all([getPractitioners(), getLocations()])
    return { practitioners, locations }
  },
  component: Page,
})

function Page() {
  const { practitioners, locations } = Route.useLoaderData()
  return <DoctorsPage practitioners={practitioners} locations={locations} />
}
