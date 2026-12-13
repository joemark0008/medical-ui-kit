import { FaqList } from '@/components/faq-list'
import { PageHeading, Section } from '@/components/section'
import { useDocumentTitle } from '@/lib/seo'
import type { FaqEntry } from '@/lib/medkit'

export function FaqPage({ entries }: { entries: FaqEntry[] }) {
  useDocumentTitle('Questions')
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Help"
        title="Questions and answers"
        intro="Appointments, your visit and billing. Can't find it? Call us or use the contact page."
      />
      <FaqList
        entries={entries}
        title="Common questions"
        headingLevel={2}
        searchable
        variant="plain"
      />
    </Section>
  )
}
