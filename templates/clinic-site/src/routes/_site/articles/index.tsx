import { createFileRoute } from '@tanstack/react-router'
import { HealthArticleList } from '@/components/health-article-card'
import { PageHeading, Section } from '@/components/section'
import { getArticles } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/articles/')({
  loader: () => getArticles(),
  component: ArticlesPage,
})

function ArticlesPage() {
  useDocumentTitle('Health articles')
  const articles = Route.useLoaderData()
  return (
    <Section className="flex flex-col gap-8">
      <PageHeading
        eyebrow="Learn"
        title="Health articles"
        intro="Short, practical reads from our doctors. General information, not personal medical advice."
      />
      <HealthArticleList articles={articles} headingLevel={2} />
    </Section>
  )
}
