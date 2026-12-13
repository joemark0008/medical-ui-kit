# health-article-card

## registry.json entry

```json
{
  "name": "health-article-card",
  "type": "registry:component",
  "title": "Health Article Card",
  "description": "Article teaser for health-information pages: optional image, topic badge, the title as a link, a clamped summary and a meta line with the author, \"Medically reviewed by … on …\", the updated date and the reading time; vertical or horizontal, clickable as a whole, default/plain/outline looks, dense and loading; plus HealthArticleList, a grid with a cap, placeholders and \"No articles yet\".",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["badge", "skeleton", "@medkit/medkit-utils"],
  "files": [
    {
      "path": "registry/medkit/health-article-card/health-article-card.tsx",
      "type": "registry:component"
    }
  ],
  "categories": ["site"]
}
```

## DocsItem (src/docs/registry.tsx)

```tsx
import { HealthArticleCardDemo } from '@/demos/health-article-card'
import healthArticleCardDemoSource from '@/demos/health-article-card.tsx?raw'
import healthArticleCardSource from '@registry/medkit/health-article-card/health-article-card.tsx?raw'

  {
    name: 'health-article-card',
    exportName: 'HealthArticleCard',
    title: 'Health Article Card',
    type: 'component',
    category: 'site',
    description:
      'Article teaser for health-information pages: image, topic, linked title, summary, and a meta line with the author, the "medically reviewed by" line, the updated date and the reading time. HealthArticleList lays cards out in a grid with a cap, placeholders and "No articles yet".',
    dependsOn: ['badge', 'skeleton', 'medkit-utils'],
    demo: HealthArticleCardDemo,
    demoSource: healthArticleCardDemoSource,
    source: healthArticleCardSource,
    usage: `import { HealthArticleCard, HealthArticleList } from '@/components/health-article-card'

<HealthArticleCard
  article={{
    id: 'a1',
    title: 'Preparing for a fasting blood test',
    summary: 'What fasting means and what you can still drink.',
    href: '/health/fasting-blood-test',
    reviewedBy: 'Dr. A. Reyes',
    reviewedAt: '2026-11-02',
    publishedAt: '2026-10-20',
    readingMinutes: 4,
    topic: 'Tests and results',
  }}
/>

<HealthArticleList articles={articles} columns={3} max={6} />`,
    props: [
      {
        name: 'article',
        type: 'HealthArticle',
        description: 'id, title, summary, href, author, reviewedBy, reviewedAt, publishedAt, readingMinutes (see readingMinutes()), imageUrl, imageAlt, topic.',
        required: true,
      },
      { name: 'layout', type: "'vertical' | 'horizontal'", description: 'Image above the text, or beside it. Default vertical.' },
      { name: 'headingLevel', type: '2 | 3 | 4', description: 'Heading level of the title. Default 3.' },
      { name: 'showImage', type: 'boolean', description: 'Show imageUrl when given. Default true.' },
      { name: 'onSelect', type: '(article) => void', description: 'Makes the whole card interactive (click, Enter, Space); the title link still works on its own.' },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the article.' },
      { name: 'variant', type: "'default' | 'plain' | 'outline'", description: 'Look, from healthArticleCardVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter padding, smaller title, no summary.' },
      { name: '...props', type: "ComponentProps<'article'>", description: 'Forwarded to the root article.' },
      { name: 'HealthArticleList', type: '{ articles, columns?, max?, loadingCount?, ...card props }', description: 'A ul grid of cards; "No articles yet" when empty.' },
    ],
  },
```

## npm export (packages/react/src/index.ts)

```ts
export * from '@registry/medkit/health-article-card/health-article-card'
```
