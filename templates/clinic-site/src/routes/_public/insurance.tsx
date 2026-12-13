import { createFileRoute } from '@tanstack/react-router'
import { InsurancePage } from '@/feature/insurance'
import { getInsurers } from '@/feature/insurance/operations'

export const Route = createFileRoute('/_public/insurance')({
  loader: () => getInsurers(),
  component: Page,
})

function Page() {
  return <InsurancePage insurers={Route.useLoaderData()} />
}
