import {
  HealthArticleCardFeatured,
  HealthArticleListFeatured,
} from '@registry/medkit/health-article-card-featured/health-article-card-featured'
import type { HealthArticle } from '@/lib/medkit'

// Placeholder pictures: busy light-and-dark stripes, so the scrim has something to prove.
function picture(a: string, b: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'><defs><linearGradient id='g' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='16' height='9' fill='url(#g)'/><path d='M0 9 16 0M-4 9 12 0M4 9 20 0' stroke='#ffffff' stroke-opacity='.5' stroke-width='1.2'/></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

// Fictional, general health information; the reviewer line is part of the record.
const articles: HealthArticle[] = [
  {
    id: 'f1',
    title: 'Preparing for a fasting blood test',
    summary:
      'What fasting means, how long it usually lasts, what you can still drink and what to bring on the day.',
    href: '#fasting-blood-test',
    author: 'Clinic editorial team',
    reviewedBy: 'Dr. A. Reyes',
    reviewedAt: '2026-11-02',
    publishedAt: '2026-10-20',
    readingMinutes: 4,
    imageUrl: picture('#0f766e', '#f8fafc'),
    imageAlt: '',
    topic: 'Tests and results',
  },
  {
    id: 'f2',
    title: 'Hand washing at home and at work',
    summary: 'The steps, how long to take and when soap matters more than sanitiser.',
    href: '#hand-washing',
    reviewedBy: 'Dr. L. Villanueva',
    reviewedAt: '2026-09-14',
    publishedAt: '2026-09-01',
    readingMinutes: 3,
    imageUrl: picture('#1e293b', '#fde68a'),
    imageAlt: '',
    topic: 'Everyday health',
  },
  {
    id: 'f3',
    title: 'Sleep and shift work',
    summary: 'Practical routines for people who work nights, from light to meal timing.',
    href: '#sleep-shift-work',
    author: 'Clinic editorial team',
    reviewedBy: 'Dr. A. Reyes',
    reviewedAt: '2026-08-30',
    publishedAt: '2026-08-21',
    readingMinutes: 6,
    topic: 'Everyday health',
  },
]

export function HealthArticleCardFeaturedDemo() {
  return (
    <div className="flex flex-col gap-8">
      <HealthArticleListFeatured articles={articles} columns={2} />
      <div className="grid gap-3 sm:grid-cols-2">
        <HealthArticleCardFeatured article={articles[1]!} variant="inverse" />
        <HealthArticleCardFeatured article={articles[2]!} variant="plain" />
      </div>
      <div className="flex max-w-sm flex-col gap-3">
        <HealthArticleCardFeatured article={articles[0]!} layout="horizontal" dense />
        <HealthArticleCardFeatured article={articles[0]!} loading />
      </div>
    </div>
  )
}
