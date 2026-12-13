import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { HealthArticle } from '@/lib/medkit'
import {
  HealthArticleCard,
  HealthArticleList,
  healthArticleCardVariants,
} from './health-article-card'

// Fictional, general health information.
const article: HealthArticle = {
  id: 'a1',
  title: 'Preparing for a fasting blood test',
  summary: 'What fasting means, how long it usually lasts and what you can still drink.',
  href: '/health/fasting-blood-test',
  author: 'MedKit editorial team',
  reviewedBy: 'Dr. A. Reyes',
  reviewedAt: '2026-11-02',
  publishedAt: '2026-10-20',
  readingMinutes: 4,
  imageUrl: 'https://example.org/images/lab.jpg',
  imageAlt: 'A row of labelled sample tubes',
  topic: 'Tests and results',
}

describe('HealthArticleCard', () => {
  it('renders an article labelled by its linked title with topic, summary and meta', () => {
    render(<HealthArticleCard article={article} />)
    const card = screen.getByRole('article', { name: 'Preparing for a fasting blood test' })
    expect(card).toHaveAttribute('data-slot', 'health-article-card')
    expect(within(card).getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(
      within(card).getByRole('link', { name: 'Preparing for a fasting blood test' }),
    ).toHaveAttribute('href', '/health/fasting-blood-test')
    expect(within(card).getByText('Tests and results')).toBeInTheDocument()
    expect(within(card).getByText(/What fasting means/)).toBeInTheDocument()
    expect(
      within(card).getByRole('img', { name: 'A row of labelled sample tubes' }),
    ).toHaveAttribute('src', 'https://example.org/images/lab.jpg')
    const meta = within(card)
      .getAllByRole('listitem')
      .map((li) => li.textContent)
    expect(meta).toEqual([
      'By MedKit editorial team',
      'Medically reviewed by Dr. A. Reyes on 2 Nov 2026',
      'Updated 20 Oct 2026',
      'Reading time: 4 min read',
    ])
  })

  it('treats an image without alt text as decorative and can hide it', () => {
    const { rerender } = render(<HealthArticleCard article={{ ...article, imageAlt: undefined }} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(document.querySelector('img')).toHaveAttribute('alt', '')
    rerender(<HealthArticleCard article={article} showImage={false} />)
    expect(document.querySelector('img')).toBeNull()
  })

  it('omits meta it does not have and shows a raw date it cannot format', () => {
    render(
      <HealthArticleCard
        article={{
          id: 'a2',
          title: 'Hand washing',
          href: '/health/hands',
          reviewedBy: 'Dr. L. V.',
          publishedAt: 'spring',
        }}
      />,
    )
    const meta = screen.getAllByRole('listitem').map((li) => li.textContent)
    expect(meta).toEqual(['Medically reviewed by Dr. L. V.', 'Updated spring'])
  })

  it('selects the whole card by click and keyboard without breaking the title link', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<HealthArticleCard article={article} onSelect={onSelect} />)
    const card = screen.getByRole('article', { name: article.title })
    await user.click(card)
    expect(onSelect).toHaveBeenCalledWith(article)
    card.focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
    await user.click(within(card).getByRole('link', { name: article.title }))
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('shows placeholders while loading', () => {
    render(<HealthArticleCard article={article} loading />)
    const card = screen.getByRole('article', { name: 'Loading article' })
    expect(card).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('exposes variant, density and layout on the root and hides the summary when dense', () => {
    const { rerender } = render(
      <HealthArticleCard
        article={article}
        variant="outline"
        dense
        layout="horizontal"
        headingLevel={2}
      />,
    )
    const card = screen.getByRole('article', { name: article.title })
    expect(card).toHaveAttribute('data-variant', 'outline')
    expect(card).toHaveAttribute('data-dense', 'true')
    expect(card).toHaveAttribute('data-layout', 'horizontal')
    expect(within(card).getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.queryByText(/What fasting means/)).not.toBeInTheDocument()
    rerender(<HealthArticleCard article={article} variant="plain" className="extra" id="art" />)
    expect(card).toHaveAttribute('data-variant', 'plain')
    expect(card).toHaveClass('extra')
    expect(card).toHaveAttribute('id', 'art')
    expect(healthArticleCardVariants({ variant: 'outline' })).toContain('border')
  })
})

describe('HealthArticleList', () => {
  const articles: HealthArticle[] = [
    article,
    { id: 'a2', title: 'Hand washing', href: '/health/hands' },
    { id: 'a3', title: 'Sleep and shift work', href: '/health/sleep' },
  ]

  it('lists articles, caps them with max and says when there are none', () => {
    const { rerender } = render(<HealthArticleList articles={articles} max={2} />)
    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getAllByRole('list')[0]).toHaveAttribute('data-slot', 'health-article-list')
    rerender(<HealthArticleList articles={[]} />)
    expect(screen.getByText('No articles yet')).toBeInTheDocument()
  })

  it('renders placeholder cards while loading and passes card props through', () => {
    render(<HealthArticleList articles={[]} loadingCount={2} variant="plain" />)
    const cards = screen.getAllByRole('article', { name: 'Loading article' })
    expect(cards).toHaveLength(2)
    expect(cards[0]).toHaveAttribute('data-variant', 'plain')
  })
})
