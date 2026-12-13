import { createFileRoute } from '@tanstack/react-router'
import { PatientChartPage } from '@/feature/patients/chart'

export const Route = createFileRoute('/_protected/patients/$id')({ component: Page })

function Page() {
  const { id } = Route.useParams()
  return <PatientChartPage id={id} />
}
