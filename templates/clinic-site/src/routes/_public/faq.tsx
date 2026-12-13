import { createFileRoute } from '@tanstack/react-router'
import { FaqPage } from '@/feature/faq'
import { getFaq } from '@/feature/faq/operations'

export const Route = createFileRoute('/_public/faq')({
  loader: () => getFaq(),
  component: Page,
})

function Page() {
  return <FaqPage entries={Route.useLoaderData()} />
}
