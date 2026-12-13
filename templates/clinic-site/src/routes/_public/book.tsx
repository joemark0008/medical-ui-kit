import { createFileRoute } from '@tanstack/react-router'
import { BookPage } from '@/feature/book'
import { getPractitioners } from '@/feature/doctors/operations'
import { getLocations } from '@/feature/locations/operations'
import { getServices } from '@/feature/services/operations'

type BookSearch = { doctor?: string; service?: string }

export const Route = createFileRoute('/_public/book')({
  validateSearch: (search: Record<string, unknown>): BookSearch => ({
    doctor: typeof search.doctor === 'string' ? search.doctor : undefined,
    service: typeof search.service === 'string' ? search.service : undefined,
  }),
  loader: async () => {
    const [services, practitioners, locations] = await Promise.all([
      getServices(),
      getPractitioners(),
      getLocations(),
    ])
    return { services, practitioners, locations }
  },
  component: Page,
})

function Page() {
  const { services, practitioners, locations } = Route.useLoaderData()
  const { doctor, service } = Route.useSearch()
  return (
    <BookPage
      services={services}
      practitioners={practitioners}
      locations={locations}
      doctor={doctor}
      service={service}
    />
  )
}
