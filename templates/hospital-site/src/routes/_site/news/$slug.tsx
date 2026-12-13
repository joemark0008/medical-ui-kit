import { createFileRoute, notFound } from '@tanstack/react-router'
import { PageHeader } from '@/components/page-header'
import { Prose } from '@/components/prose'
import { Button } from '@/components/ui/button'
import { getArticle } from '@/api/site'
import { formatDate } from '@/lib/medkit'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/news/$slug')({
  loader: async ({ params }) => {
    const article = await getArticle(params.slug)
    if (!article) throw notFound()
    return article
  },
  component: ArticlePage,
})

function ArticlePage() {
  const article = Route.useLoaderData()
  useDocumentTitle(article.title)
  const meta = [
    article.author,
    article.publishedAt ? formatDate(article.publishedAt) : undefined,
    article.reviewedBy
      ? `Reviewed by ${article.reviewedBy}${article.reviewedAt ? `, ${formatDate(article.reviewedAt)}` : ''}`
      : undefined,
  ].filter(Boolean)
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <PageHeader eyebrow={article.topic} title={article.title} intro={meta.join(' · ')} />
      <Prose text={article.body} />
      <div className="mt-10">
        <Button asChild variant="outline">
          <a href="/news">All news</a>
        </Button>
      </div>
    </article>
  )
}
