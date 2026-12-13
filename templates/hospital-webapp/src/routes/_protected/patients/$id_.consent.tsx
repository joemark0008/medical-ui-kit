import { createFileRoute } from '@tanstack/react-router'
import { ConsentPage } from '@/feature/patients/consent'

export const Route = createFileRoute('/_protected/patients/$id_/consent')({ component: Page })

function Page() {
  const { id } = Route.useParams()
  return <ConsentPage id={id} />
}
