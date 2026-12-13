import { createFileRoute } from '@tanstack/react-router'
import { DischargeSummaryPage } from '@/feature/patients/discharge'

export const Route = createFileRoute('/_protected/patients/$id_/discharge')({ component: Page })

function Page() {
  const { id } = Route.useParams()
  return <DischargeSummaryPage id={id} />
}
