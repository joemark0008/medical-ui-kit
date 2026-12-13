import { createFileRoute } from '@tanstack/react-router'
import { FaqList } from '@/components/faq-list'
import { PageHeader } from '@/components/page-header'
import { useAsync } from '@/components/use-async'
import { getFaq } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/faq')({ component: FaqPage })

function FaqPage() {
  useDocumentTitle('Questions')
  const entries = useAsync(getFaq, 'faq')
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="Patients & visitors"
        title="Questions"
        intro="Visiting, admissions and billing. If your question is not here, call the main number."
      />
      <FaqList entries={entries ?? []} title="Frequently asked" searchable grouped />
    </div>
  )
}
