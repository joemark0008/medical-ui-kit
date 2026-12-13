  {
    name: 'health-article-card-featured',
    exportName: 'HealthArticleCardFeatured',
    title: 'Health Article Card (featured)',
    designOf: 'health-article-card',
    design: 'Featured',
    type: 'component',
    category: 'site',
    description:
      'The lead story of a health-information page: a large image with the topic, linked title, summary and the "medically reviewed by" meta on a scrim of the card’s own surface token, so the text stays readable over any photo; a solid surface without an image. HealthArticleListFeatured puts a wide lead above a grid.',
    dependsOn: ['badge', 'skeleton', 'health-article-card', 'medkit-utils'],
    demo: HealthArticleCardFeaturedDemo,
    demoSource: healthArticleCardFeaturedDemoSource,
    source: healthArticleCardFeaturedSource,
    usage: `import {
  HealthArticleCardFeatured,
  HealthArticleListFeatured,
} from '@/components/health-article-card-featured'

<HealthArticleCardFeatured
  layout="horizontal"
  article={{
    id: 'a1',
    title: 'Preparing for a fasting blood test',
    summary: 'What fasting means and what you can still drink.',
    href: '/health/fasting-blood-test',
    reviewedBy: 'Dr. A. Reyes',
    reviewedAt: '2026-11-02',
    readingMinutes: 4,
    imageUrl: '/images/lab.jpg',
    topic: 'Tests and results',
  }}
/>

<HealthArticleListFeatured articles={articles} columns={3} max={7} />`,
    props: [
      {
        name: 'article',
        type: 'HealthArticle',
        description:
          'The same record as Health Article Card: id, title, summary, href, author, reviewedBy, reviewedAt, publishedAt, readingMinutes, imageUrl, imageAlt, topic.',
        required: true,
      },
      {
        name: 'layout',
        type: "'vertical' | 'horizontal'",
        description: 'A tall card (default) or a wide banner from sm up. Long text grows the card.',
      },
      {
        name: 'headingLevel',
        type: '2 | 3 | 4',
        description: 'Heading level of the title. Default 3.',
      },
      {
        name: 'showImage',
        type: 'boolean',
        description: 'Show imageUrl when given; without it the card is a solid surface. Default true.',
      },
      {
        name: 'onSelect',
        type: '(article) => void',
        description:
          'Makes the whole card the control (click, Enter, Space); the title link then covers only the title.',
      },
      { name: 'loading', type: 'boolean', description: 'Placeholders instead of the article.' },
      {
        name: 'variant',
        type: "'default' | 'inverse' | 'plain'",
        description:
          'Card surface (default), inverted surface, or page background; the scrim always uses the same surface token. Classes are exported as healthArticleCardFeaturedVariants.',
      },
      { name: 'dense', type: 'boolean', description: 'Less padding, a smaller title, no summary.' },
      {
        name: '...props',
        type: "ComponentProps<'article'>",
        description:
          'Forwarded to the root article. HealthArticleListFeatured takes articles, columns, max, loadingCount and the card props.',
      },
    ],
  },
