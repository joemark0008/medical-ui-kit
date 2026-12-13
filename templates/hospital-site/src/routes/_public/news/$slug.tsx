import { createFileRoute, notFound } from '@tanstack/react-router'
import { ArticlePage } from '@/feature/news/detail'
import { getArticle } from '@/feature/news/operations'

export const Route = createFileRoute('/_public/news/$slug')({
  loader: async ({ params }) => {
    const article = await getArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  component: Page,
})

function Page() {
  const article = Route.useLoaderData()
  return <ArticlePage article={article} />
}
