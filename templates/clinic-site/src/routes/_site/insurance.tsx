import { createFileRoute } from '@tanstack/react-router'
import { InsuranceList } from '@/components/insurance-list'
import { PageHeading, Section } from '@/components/section'
import { getInsurers } from '@/api/site'
import { paymentOptions } from '@/data/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/insurance')({
  loader: () => getInsurers(),
  component: InsurancePage,
})

function InsurancePage() {
  useDocumentTitle('Insurance')
  const insurers = Route.useLoaderData()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Billing"
        title="Insurance and payment"
        intro="Coverage depends on your plan. Bring your card and a photo ID to every visit."
      />
      <InsuranceList
        insurers={insurers}
        title="Plans we accept"
        headingLevel={2}
        paymentOptions={paymentOptions}
        searchable
        variant="plain"
      />
    </Section>
  )
}
