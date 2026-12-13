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
import { SiteHeader } from './site-header'

async function renderHeader() {
  const rootRoute = createRootRoute({
    component: () => (
      <>
        <SiteHeader />
        <Outlet />
      </>
    ),
  })
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/', component: () => <h1>Home</h1> }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: '/components',
      component: () => <h1>Components page</h1>,
    }),
    createRoute({
      getParentRoute: () => rootRoute,
      path: '/docs/$slug',
      component: () => <h1>Doc</h1>,
    }),
  ])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  render(<RouterProvider router={router} />)
  await screen.findByRole('heading', { name: 'Home' })
}

describe('SiteHeader', () => {
  it('opens the mobile menu with every nav link and closes it on navigation', async () => {
    const user = userEvent.setup({ delay: null })
    await renderHeader()
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const menu = await screen.findByRole('dialog')
    const mobileNav = within(menu).getByRole('navigation', { name: 'Mobile' })
    for (const label of ['Docs', 'Components', 'Theming']) {
      expect(within(mobileNav).getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(within(menu).getByRole('link', { name: /GitHub/ })).toBeInTheDocument()
    await user.click(within(mobileNav).getByRole('link', { name: 'Components' }))
    await screen.findByRole('heading', { name: 'Components page' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  }, 15000)
})
