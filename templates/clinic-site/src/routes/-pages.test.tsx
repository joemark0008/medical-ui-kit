import { render, screen, within } from '@testing-library/react'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'

async function renderAt(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router} />)
  await router.load()
}

const heading = (name: RegExp | string, level = 1) =>
  screen.findByRole('heading', { level, name }, { timeout: 3000 })
const main = () => within(screen.getByRole('main'))

describe('clinic site pages', () => {
  it('home: hero, services, doctors, hours, testimonials, questions, articles', async () => {
    await renderAt('/')
    expect(await heading('Care for every family, close to home')).toBeInTheDocument()
    expect(await main().findByRole('heading', { level: 2, name: 'Services' })).toBeInTheDocument()
    expect(await heading('Meet the doctors', 2)).toBeInTheDocument()
    expect(await heading('What patients say', 2)).toBeInTheDocument()
    expect(await heading('Common questions', 2)).toBeInTheDocument()
    expect(await heading('Health articles', 2)).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(document.title).toBe('Sampaguita Family Clinic')
  })

  it('services: every service grouped by department', async () => {
    await renderAt('/services')
    expect(await heading('Services')).toBeInTheDocument()
    expect(await heading('Every service', 2)).toBeInTheDocument()
    expect(main().getAllByText('Laboratory').length).toBeGreaterThan(0)
    expect(main().getByRole('heading', { level: 3, name: 'Diagnostics' })).toBeInTheDocument()
    expect(document.title).toBe('Services · Sampaguita Family Clinic')
  })

  it('doctors: the directory with a search box', async () => {
    await renderAt('/doctors')
    expect(await heading('Doctors')).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: /search/i })).toBeInTheDocument()
    expect(screen.getAllByText('Dr. Ana Reyes').length).toBeGreaterThan(0)
  })

  it('doctor profile: bio, locations and a booking link', async () => {
    await renderAt('/doctors/dizon')
    expect(await heading('About Dr. Carmen Dizon')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Book with/ })).toHaveAttribute(
      'href',
      '/book?doctor=dizon',
    )
    expect(main().getAllByText('Rizal Avenue Clinic').length).toBeGreaterThan(0)
    expect(document.title).toBe('Dr. Carmen Dizon · Sampaguita Family Clinic')
  })

  it('unknown doctor: not found inside the layout', async () => {
    await renderAt('/doctors/nobody')
    expect(await heading('Page not found')).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('locations: hours table and both clinics', async () => {
    await renderAt('/locations')
    expect(await heading('Hours and locations')).toBeInTheDocument()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getByText('North Branch')).toBeInTheDocument()
  })

  it('insurance: plans by group and ways to pay', async () => {
    await renderAt('/insurance')
    expect(await heading('Insurance and payment')).toBeInTheDocument()
    expect(screen.getByText('PhilHealth')).toBeInTheDocument()
    expect(screen.getByText('GCash')).toBeInTheDocument()
  })

  it('book: the request form, pre-filled from the address', async () => {
    await renderAt('/book?doctor=reyes')
    expect(await heading('Book an appointment')).toBeInTheDocument()
    expect(screen.getByRole('form', { name: /appointment/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send request/i })).toBeEnabled()
  })

  it('faq: searchable questions', async () => {
    await renderAt('/faq')
    expect(await heading('Questions and answers')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'How do I book an appointment?' }),
    ).toBeInTheDocument()
  })

  it('articles: the list and one article', async () => {
    await renderAt('/articles')
    expect(await heading('Health articles')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'A simple checklist for flu season' })).toHaveAttribute(
      'href',
      '/articles/flu-season-checklist',
    )
  })

  it('article: title, meta and body paragraphs', async () => {
    await renderAt('/articles/well-child-visits')
    expect(await heading('What happens at a well-child visit')).toBeInTheDocument()
    expect(screen.getByText(/By Dr\. Carmen Dizon/)).toBeInTheDocument()
    expect(screen.getByText(/Reviewed by Dr\. Grace Lim/)).toBeInTheDocument()
  })

  it('contact: phone, email and the clinics', async () => {
    await renderAt('/contact')
    expect(await heading('Contact Sampaguita Family Clinic')).toBeInTheDocument()
    expect(main().getByRole('link', { name: 'hello@example.org' })).toHaveAttribute(
      'href',
      'mailto:hello@example.org',
    )
  })

  it('unknown page: 404 inside the layout', async () => {
    await renderAt('/nothing-here')
    expect(await heading('Page not found')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })
})
