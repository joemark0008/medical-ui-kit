import { createFileRoute } from '@tanstack/react-router'
import { ContactPage } from '@/feature/contact'
import { getLocations } from '@/feature/locations/operations'

export const Route = createFileRoute('/_public/contact')({
  loader: () => getLocations(),
  component: Page,
})

function Page() {
  return <ContactPage locations={Route.useLoaderData()} />
}
