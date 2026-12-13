import { PageHeader } from '@/layout/PageHeader'
import { Prose } from '@/components/prose'
import { Button } from '@/components/ui/button'
import type { NewsArticle } from '@/feature/news/operations'
import { formatDate } from '@/lib/medkit'
import { useDocumentTitle } from '@/lib/seo'

export function ArticlePage({ article }: { article: NewsArticle }) {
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
