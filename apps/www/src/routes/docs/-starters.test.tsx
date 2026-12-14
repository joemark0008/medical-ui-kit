import { render, screen } from '@testing-library/react'
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { describe, expect, it, vi } from 'vitest'
import { Route as StartersRoute, starters } from './starters'

vi.mock('@/components/code-viewer', () => ({
  CodeViewer: ({ code }: { code: string }) => <pre>{code}</pre>,
}))

async function renderPage() {
  const rootRoute = createRootRoute({ component: () => <Outlet /> })
  const Page = StartersRoute.options.component!
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/starters', component: Page }),
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/$slug' }),
  ])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/docs/starters'] }),
  })
  render(<RouterProvider router={router} />)
  await screen.findByRole('heading', { level: 1, name: 'Starters' }, { timeout: 15000 })
}

describe('Starters page', { timeout: 30000 }, () => {
  it('lists the four starters, each with its folder link and copyable setup steps', async () => {
    await renderPage()
    expect(starters).toHaveLength(4)
    for (const starter of starters) {
      expect(screen.getByRole('link', { name: `templates/${starter.name}` })).toHaveAttribute(
        'href',
        expect.stringContaining(`/templates/${starter.name}`),
      )
    }
    for (const starter of starters) {
      expect(screen.getByRole('region', { name: starter.title })).toBeInTheDocument()
      expect(
        screen.getByText(new RegExp(`^npx degit .*/templates/${starter.name}#main my-app$`)),
      ).toBeInTheDocument()
      expect(screen.getByText(`http://localhost:${starter.port}`)).toBeInTheDocument()
    }
  })
})
