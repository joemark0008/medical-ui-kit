import { createFileRoute } from '@tanstack/react-router'
import { ServicesPage } from '@/feature/services'
import { getServices } from '@/feature/services/operations'

export const Route = createFileRoute('/_public/services')({
  loader: () => getServices(),
  component: Page,
})

function Page() {
  return <ServicesPage services={Route.useLoaderData()} />
}
