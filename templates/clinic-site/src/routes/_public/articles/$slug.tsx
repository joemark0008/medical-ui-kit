import { createFileRoute, notFound } from '@tanstack/react-router'
import { ArticlePage } from '@/feature/articles/detail'
import { getArticle } from '@/feature/articles/operations'

export const Route = createFileRoute('/_public/articles/$slug')({
  loader: async ({ params }) => {
    const article = await getArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  component: Page,
})

function Page() {
  return <ArticlePage article={Route.useLoaderData()} />
}
