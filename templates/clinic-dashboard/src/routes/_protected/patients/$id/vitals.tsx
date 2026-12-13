import { createFileRoute } from '@tanstack/react-router'
import { VitalsPage } from '@/feature/patients/vitals'

export const Route = createFileRoute('/_protected/patients/$id/vitals')({ component: Page })

function Page() {
  const { id } = Route.useParams()
  return <VitalsPage id={id} />
}
