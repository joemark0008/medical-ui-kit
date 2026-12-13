import { useState } from 'react'
import {
  HealthArticleCard,
  HealthArticleList,
  type HealthArticleCardLayout,
  type HealthArticleCardVariant,
} from '@registry/medkit/health-article-card/health-article-card'
import type { HealthArticle } from '@/lib/medkit'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: HealthArticleCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

// Fictional, general health information; the reviewer line is part of the record.
const articles: HealthArticle[] = [
  {
    id: 'a1',
    title: 'Preparing for a fasting blood test',
    summary:
      'What fasting means, how long it usually lasts, what you can still drink and what to bring on the day.',
    href: '#fasting-blood-test',
    author: 'Clinic editorial team',
    reviewedBy: 'Dr. A. Reyes',
    reviewedAt: '2026-11-02',
    publishedAt: '2026-10-20',
    readingMinutes: 4,
    imageUrl:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 9'%3E%3Crect width='16' height='9' fill='%23cbd5e1'/%3E%3C/svg%3E",
    imageAlt: '',
    topic: 'Tests and results',
  },
  {
    id: 'a2',
    title: 'Hand washing at home and at work',
    summary: 'The steps, how long to take and when soap matters more than sanitiser.',
    href: '#hand-washing',
    reviewedBy: 'Dr. L. Villanueva',
    reviewedAt: '2026-09-14',
    publishedAt: '2026-09-01',
    readingMinutes: 3,
    topic: 'Everyday health',
  },
  {
    id: 'a3',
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

export function HealthArticleCardDemo() {
  const [variant, setVariant] = useState<HealthArticleCardVariant>('default')
  const [layout, setLayout] = useState<HealthArticleCardLayout>('vertical')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Card look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as HealthArticleCardVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Layout"
          value={layout}
          onValueChange={(value) => {
            if (value) setLayout(value as HealthArticleCardLayout)
          }}
        >
          <ToggleGroupItem value="vertical">Vertical</ToggleGroupItem>
          <ToggleGroupItem value="horizontal">Horizontal</ToggleGroupItem>
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
      </div>
      <HealthArticleList
        articles={articles}
        columns={layout === 'horizontal' ? 1 : 3}
        layout={layout}
        variant={variant}
        dense={dense}
      />
      <HealthArticleCard
        article={articles[0]!}
        layout={layout}
        variant={variant}
        dense={dense}
        loading
      />
    </div>
  )
}
