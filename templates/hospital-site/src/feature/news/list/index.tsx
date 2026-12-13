import { HealthArticleList } from '@/components/health-article-card'
import { PageHeader } from '@/layout/PageHeader'
import { useAsync } from '@/hooks/useAsync'
import { getArticles } from '@/feature/news/operations'
import { useDocumentTitle } from '@/lib/seo'

export function NewsPage() {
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
