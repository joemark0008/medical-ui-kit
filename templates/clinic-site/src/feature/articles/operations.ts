// Mock operations: swap the bodies for your backend or CMS calls and keep the names and return
// types. Shared by the article list and article pages; getArticles is also used by home.
import { sleep } from '@/data/delay'
import { articles, type Article } from '@/data/site'

export type { Article }

export async function getArticles(): Promise<Article[]> {
  await sleep(100)
  return articles
}

export async function getArticle(slug: string): Promise<Article | null> {
  await sleep(100)
  return articles.find((a) => a.slug === slug) ?? null
}
