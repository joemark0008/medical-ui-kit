import { createFileRoute } from '@tanstack/react-router'
import { RecordVitalsPage } from '@/feature/patients/vitals'

export const Route = createFileRoute('/_protected/patients/$id_/vitals')({ component: Page })

function Page() {
  const { id } = Route.useParams()
  return <RecordVitalsPage id={id} />
}
