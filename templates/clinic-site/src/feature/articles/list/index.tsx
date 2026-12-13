import { HealthArticleList } from '@/components/health-article-card'
import { PageHeading, Section } from '@/components/section'
import type { Article } from '@/feature/articles/operations'
import { useDocumentTitle } from '@/lib/seo'

export function ArticlesPage({ articles }: { articles: Article[] }) {
  useDocumentTitle('Health articles')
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
