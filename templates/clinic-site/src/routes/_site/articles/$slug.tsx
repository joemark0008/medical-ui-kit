import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { Section } from '@/components/section'
import { getArticle } from '@/api/site'
import { formatDate } from '@/lib/medkit'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/articles/$slug')({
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
  return (
    <Section>
      <article className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <nav aria-label="Breadcrumb" className="text-muted-foreground text-sm">
          <Link to="/articles" className="underline-offset-4 hover:underline">
            Health articles
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{article.title}</span>
        </nav>
        <header className="flex flex-col gap-3">
          {article.topic ? (
            <Badge variant="secondary" className="w-fit">
              {article.topic}
            </Badge>
          ) : null}
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{article.title}</h1>
          {article.summary ? (
            <p className="text-muted-foreground text-lg">{article.summary}</p>
          ) : null}
          <p className="text-muted-foreground text-sm">
            {article.author ? <span>By {article.author}</span> : null}
            {article.publishedAt ? <span> · {formatDate(article.publishedAt)}</span> : null}
            {article.readingMinutes ? <span> · {article.readingMinutes} min read</span> : null}
          </p>
          {article.reviewedBy ? (
            <p className="text-muted-foreground text-sm">
              Reviewed by {article.reviewedBy}
              {article.reviewedAt ? ` on ${formatDate(article.reviewedAt)}` : ''}
            </p>
          ) : null}
        </header>
        <div className="flex flex-col gap-4 text-base leading-7">
          {article.body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <p className="text-muted-foreground border-t pt-4 text-sm">
          This article is general information, not medical advice. For questions about your own
          health, book a visit.
        </p>
      </article>
    </Section>
  )
}
