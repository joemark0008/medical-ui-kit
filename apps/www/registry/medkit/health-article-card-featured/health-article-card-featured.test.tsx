import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { HealthArticle } from '@/lib/medkit'
import {
  HealthArticleCardFeatured,
  HealthArticleListFeatured,
  healthArticleCardFeaturedVariants,
  type HealthArticleCardFeaturedVariant,
} from './health-article-card-featured'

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

function card(name = article.title) {
  return screen.getByRole('article', { name })
}

function meta() {
  return within(card())
    .getAllByRole('listitem')
    .map((li) => li.textContent)
}

describe('HealthArticleCardFeatured', () => {
  it('lays topic, linked title, summary and meta over the image', () => {
    render(<HealthArticleCardFeatured article={article} />)
    const root = card()
    expect(root).toHaveAttribute('data-slot', 'health-article-card-featured')
    expect(root).toHaveAttribute('data-image', 'true')
    expect(within(root).getByRole('heading', { level: 3 })).toBeInTheDocument()
    expect(within(root).getByRole('link', { name: article.title })).toHaveAttribute(
      'href',
      '/health/fasting-blood-test',
    )
    expect(within(root).getByText('Tests and results')).toBeInTheDocument()
    expect(within(root).getByText(/What fasting means/)).toBeInTheDocument()
    expect(
      within(root).getByRole('img', { name: 'A row of labelled sample tubes' }),
    ).toHaveAttribute('src', 'https://example.org/images/lab.jpg')
    expect(meta()).toEqual([
      'By MedKit editorial team',
      'Medically reviewed by Dr. A. Reyes on 2 Nov 2026',
      'Updated 20 Oct 2026',
      'Reading time: 4 min read',
    ])
  })

  it('puts the text on a scrim of the surface token, with a fade above it', () => {
    const { container } = render(<HealthArticleCardFeatured article={article} />)
    const scrim = container.querySelector('[data-slot=health-article-card-featured-scrim]')
    const fade = container.querySelector('[data-slot=health-article-card-featured-fade]')
    expect(scrim).toHaveClass('bg-(--featured-surface)/95')
    expect(scrim).toContainElement(screen.getByRole('heading'))
    expect(fade).toHaveAttribute('aria-hidden', 'true')
    expect(fade).toHaveClass('from-(--featured-surface)/95')
    expect(card()).toHaveClass('[--featured-surface:var(--card)]', 'text-card-foreground')
  })

  it('falls back to a solid surface without an image, or when showImage is false', () => {
    const { container, rerender } = render(
      <HealthArticleCardFeatured article={{ ...article, imageUrl: undefined }} />,
    )
    expect(card()).not.toHaveAttribute('data-image')
    expect(container.querySelector('img')).toBeNull()
    expect(container.querySelector('[data-slot=health-article-card-featured-fade]')).toBeNull()
    expect(
      container.querySelector('[data-slot=health-article-card-featured-scrim]'),
    ).not.toHaveClass('bg-(--featured-surface)/95')
    expect(card()).toHaveClass('bg-card', 'min-h-56')
    rerender(<HealthArticleCardFeatured article={article} showImage={false} />)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText(/What fasting means/)).toBeInTheDocument()
  })

  it('treats an image without alt text as decorative', () => {
    render(<HealthArticleCardFeatured article={{ ...article, imageAlt: undefined }} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(document.querySelector('img')).toHaveAttribute('alt', '')
  })

  it('omits meta it does not have and shows a raw date it cannot format', () => {
    render(
      <HealthArticleCardFeatured
        article={{
          id: 'a2',
          title: 'Hand washing',
          href: '/health/hands',
          reviewedBy: 'Dr. L. V.',
          publishedAt: 'spring',
        }}
      />,
    )
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual([
      'Medically reviewed by Dr. L. V.',
      'Updated spring',
    ])
  })

  it('stretches the title link over the card, unless the card itself is selectable', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const { rerender } = render(<HealthArticleCardFeatured article={article} />)
    expect(screen.getByRole('link')).toHaveClass('after:absolute', 'after:inset-0')
    expect(card()).not.toHaveAttribute('tabindex')

    rerender(<HealthArticleCardFeatured article={article} onSelect={onSelect} />)
    const link = screen.getByRole('link')
    expect(link).not.toHaveClass('after:absolute')
    await user.click(card())
    expect(onSelect).toHaveBeenCalledWith(article)
    card().focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledTimes(2)
    await user.click(link)
    expect(onSelect).toHaveBeenCalledTimes(2)
  })

  it('shows placeholders while loading', () => {
    render(<HealthArticleCardFeatured article={article} loading />)
    const root = screen.getByRole('article', { name: 'Loading article' })
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('exposes layout and density, hides the summary when dense and forwards props', () => {
    render(
      <HealthArticleCardFeatured
        article={article}
        dense
        layout="horizontal"
        headingLevel={2}
        className="extra"
        id="lead"
      />,
    )
    const root = card()
    expect(root).toHaveAttribute('data-layout', 'horizontal')
    expect(root).toHaveAttribute('data-dense', 'true')
    expect(root).toHaveClass('extra', 'sm:aspect-[21/9]')
    expect(root).toHaveAttribute('id', 'lead')
    expect(within(root).getByRole('heading', { level: 2 })).toBeInTheDocument()
    expect(screen.queryByText(/What fasting means/)).not.toBeInTheDocument()
  })

  it.each<HealthArticleCardFeaturedVariant>(['default', 'inverse', 'plain'])(
    'renders the same content in the %s look, dense or not',
    (variant) => {
      for (const dense of [false, true]) {
        const { unmount } = render(
          <HealthArticleCardFeatured article={article} variant={variant} dense={dense} />,
        )
        const root = card()
        expect(root).toHaveAttribute('data-variant', variant)
        if (dense) expect(root).toHaveAttribute('data-dense', 'true')
        else expect(root).not.toHaveAttribute('data-dense')
        expect(within(root).getByRole('link', { name: article.title })).toBeInTheDocument()
        expect(within(root).getByText('Tests and results')).toBeInTheDocument()
        expect(meta()).toHaveLength(4)
        unmount()
      }
      // Every look names its scrim surface, so the text always sits on a theme surface.
      expect(healthArticleCardFeaturedVariants({ variant })).toMatch(/\[--featured-surface:var\(--/)
    },
  )
})

describe('HealthArticleListFeatured', () => {
  const articles: HealthArticle[] = [
    article,
    { id: 'a2', title: 'Hand washing', href: '/health/hands' },
    { id: 'a3', title: 'Sleep and shift work', href: '/health/sleep' },
  ]

  it('leads with the first article across the row, caps with max, says when there are none', () => {
    const { rerender } = render(<HealthArticleListFeatured articles={articles} max={2} />)
    const list = screen.getAllByRole('list')[0]!
    expect(list).toHaveAttribute('data-slot', 'health-article-list-featured')
    const cards = screen.getAllByRole('article')
    expect(cards).toHaveLength(2)
    expect(cards[0]).toHaveAttribute('data-layout', 'horizontal')
    expect(cards[0]!.closest('li')).toHaveClass('col-span-full')
    expect(cards[1]).toHaveAttribute('data-layout', 'vertical')
    rerender(<HealthArticleListFeatured articles={articles} columns={1} />)
    expect(screen.getAllByRole('article')[0]).toHaveAttribute('data-layout', 'vertical')
    rerender(<HealthArticleListFeatured articles={[]} />)
    expect(screen.getByText('No articles yet')).toBeInTheDocument()
  })

  it('renders placeholder cards while loading and passes card props through', () => {
    render(<HealthArticleListFeatured articles={[]} loadingCount={3} variant="inverse" />)
    const cards = screen.getAllByRole('article', { name: 'Loading article' })
    expect(cards).toHaveLength(3)
    expect(cards[1]).toHaveAttribute('data-variant', 'inverse')
  })
})
