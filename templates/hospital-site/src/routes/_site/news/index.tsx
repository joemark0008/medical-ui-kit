import { createFileRoute } from '@tanstack/react-router'
import { HealthArticleList } from '@/components/health-article-card'
import { PageHeader } from '@/components/page-header'
import { useAsync } from '@/components/use-async'
import { getArticles } from '@/api/site'
import { useDocumentTitle } from '@/lib/seo'

export const Route = createFileRoute('/_site/news/')({ component: NewsPage })

function NewsPage() {
  useDocumentTitle('News')
  const articles = useAsync(getArticles, 'articles')
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <PageHeader
        eyebrow="About"
        title="News"
        intro="Hospital news, community clinics and updates for visitors."
      />
      <HealthArticleList articles={articles ?? []} columns={3} headingLevel={2} />
    </div>
  )
}
