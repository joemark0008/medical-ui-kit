// Mock operations: swap the bodies for your backend calls and keep the names and return types.
import { sleep } from '@/data/delay'
import { articles, type NewsArticle } from '@/data/site'

export type { NewsArticle }

export async function getArticles(): Promise<NewsArticle[]> {
  await sleep(100)
  return [...articles].sort((a, b) => String(b.publishedAt).localeCompare(String(a.publishedAt)))
}

export async function getArticle(slug: string): Promise<NewsArticle | undefined> {
  await sleep(100)
  return articles.find((article) => article.slug === slug)
}
