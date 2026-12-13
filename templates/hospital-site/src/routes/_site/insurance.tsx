import { createFileRoute } from '@tanstack/react-router'
import { InsuranceList } from '@/components/insurance-list'
import { PageHeader } from '@/components/page-header'
import { useAsync } from '@/components/use-async'
import { getInsurers } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/insurance')({ component: InsurancePage })

function InsurancePage() {
  useDocumentTitle('Insurance')
  const insurers = useAsync(getInsurers, 'insurers')
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Patients & visitors"
        title="Insurance accepted"
        intro="Coverage depends on your plan. Bring your card, and for planned admissions ask your HMO for a letter of authorisation before you arrive."
      />
      <InsuranceList
        insurers={insurers ?? []}
        title="Insurers and HMOs"
        searchable
        columns={3}
        paymentOptions={['Cash', 'Debit and credit cards', 'Bank transfer', 'GCash']}
      />
    </div>
  )
}
