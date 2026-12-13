import { createFileRoute } from '@tanstack/react-router'
import { ArticlesPage } from '@/feature/articles/list'
import { getArticles } from '@/feature/articles/operations'

export const Route = createFileRoute('/_public/articles/')({
  loader: () => getArticles(),
  component: Page,
})

function Page() {
  return <ArticlesPage articles={Route.useLoaderData()} />
}
