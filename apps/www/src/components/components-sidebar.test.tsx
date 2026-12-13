import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { docsItems } from '@/docs/registry'
import { ComponentsSidebar } from './components-sidebar'

function renderSidebar(initial = '/components') {
  const rootRoute = createRootRoute({
    component: () => (
      <>
        <ComponentsSidebar />
        <Outlet />
      </>
    ),
  })
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/components' }),
    createRoute({ getParentRoute: () => rootRoute, path: '/components/$name' }),
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/$slug' }),
  ])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initial] }),
  })
  render(<RouterProvider router={router} />)
  return router
}

describe('ComponentsSidebar', () => {
  it('lists every base item with its designs nested underneath', async () => {
    renderSidebar()
    const nav = await screen.findByRole('navigation', { name: 'Components' })
    for (const item of docsItems.filter((item) => !item.designOf)) {
      expect(within(nav).getByRole('link', { name: item.title })).toHaveAttribute(
        'href',
        `/components/${item.name}`,
      )
    }
    const base = within(nav).getByRole('link', { name: 'Patient Table' })
    const designs = within(base.parentElement as HTMLElement).getAllByRole('link')
    expect(designs.map((link) => link.getAttribute('href'))).toEqual([
      '/components/patient-table',
      '/components/patient-table-cards',
    ])
  })

  it('starts with Installation, Theming, Customizer, AI tools, Starters and Brand', async () => {
    renderSidebar()
    const nav = await screen.findByRole('navigation', { name: 'Components' })
    const links = within(nav).getAllByRole('link').slice(0, 6)
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/docs/installation',
      '/docs/theming',
      '/docs/customizer',
      '/docs/ai',
      '/docs/starters',
      '/docs/brand',
    ])
  })

  it('marks the current page', async () => {
    renderSidebar('/components/vitals-card')
    const link = await screen.findByRole('link', { name: 'Vitals Card' })
    expect(link).toHaveAttribute('data-status', 'active')
  })

  it('filters the list as you type and keeps a matching design under its base item', async () => {
    const user = userEvent.setup()
    renderSidebar()
    const search = await screen.findByRole('searchbox', { name: 'Search components' })
    await user.type(search, 'patient-table-cards')
    const nav = screen.getByRole('navigation', { name: 'Components' })
    expect(within(nav).getByRole('link', { name: 'Patient Table' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Cards' })).toHaveAttribute(
      'href',
      '/components/patient-table-cards',
    )
    expect(within(nav).queryByRole('link', { name: 'Vitals Card' })).not.toBeInTheDocument()
    expect(within(nav).queryByRole('link', { name: 'Installation' })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(/of \d+ components/)
  })

  it('says when nothing matches and clears the query', async () => {
    const user = userEvent.setup()
    renderSidebar()
    const search = await screen.findByRole('searchbox', { name: 'Search components' })
    await user.type(search, 'zzzz')
    expect(screen.getByRole('status')).toHaveTextContent('No components match “zzzz”.')
    await user.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(search).toHaveValue('')
    expect(search).toHaveFocus()
    expect(screen.getByRole('link', { name: 'Installation' })).toBeInTheDocument()
  })

  it('focuses the search on "/"', async () => {
    const user = userEvent.setup()
    renderSidebar()
    const search = await screen.findByRole('searchbox', { name: 'Search components' })
    await user.keyboard('/')
    expect(search).toHaveFocus()
    expect(search).toHaveValue('')
  })
})
