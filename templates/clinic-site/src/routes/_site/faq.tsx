import { createFileRoute } from '@tanstack/react-router'
import { FaqList } from '@/components/faq-list'
import { PageHeading, Section } from '@/components/section'
import { getFaq } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/faq')({
  loader: () => getFaq(),
  component: FaqPage,
})

function FaqPage() {
  useDocumentTitle('Questions')
  const entries = Route.useLoaderData()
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
