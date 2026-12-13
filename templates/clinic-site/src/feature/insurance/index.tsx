import { InsuranceList } from '@/components/insurance-list'
import { PageHeading, Section } from '@/components/section'
import { paymentOptions } from '@/feature/insurance/operations'
import { useDocumentTitle } from '@/lib/seo'
import type { Insurer } from '@/lib/medkit'

export function InsurancePage({ insurers }: { insurers: Insurer[] }) {
  useDocumentTitle('Insurance')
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
