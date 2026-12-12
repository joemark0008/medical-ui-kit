import { render, screen, within } from '@testing-library/react'
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router'
import { describe, expect, it, vi } from 'vitest'
import { colorTokens } from '@/lib/tokens'
import { Route as ThemingRoute } from './theming'

// Monaco is a few MB and has no DOM in jsdom: the plain fallback is enough here.
vi.mock('@/components/code-viewer', () => ({
  CodeViewer: ({ code }: { code: string }) => <pre>{code}</pre>,
}))

async function renderPage() {
  const rootRoute = createRootRoute({ component: () => <Outlet /> })
  const Page = ThemingRoute.options.component!
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/theming', component: Page }),
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/$slug' }),
  ])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/docs/theming'] }),
  })
  render(<RouterProvider router={router} />)
  // The first render also loads the route tree; give it longer than the default second.
  await screen.findByRole('heading', { level: 1, name: 'Theming' }, { timeout: 5000 })
}

describe('Theming page', () => {
  it('has the sections in order', async () => {
    await renderPage()
    const headings = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(headings).toEqual([
      'Two token layers',
      'Overriding colours',
      'Fonts',
      'Radius scale',
      'Dark mode',
      'Presets',
      'The npm stylesheet and the registry',
      'Token reference',
    ])
  })

  it('has a copy control on every snippet', async () => {
    await renderPage()
    expect(screen.getAllByRole('button', { name: 'Copy code' }).length).toBeGreaterThanOrEqual(7)
  })

  it('lists every token with its role and both defaults', async () => {
    await renderPage()
    for (const token of colorTokens) {
      const row = screen.getByRole('cell', { name: `--${token.name}` }).closest('tr')!
      const cells = within(row).getAllByRole('cell')
      expect(cells[1]).toHaveTextContent(token.role)
      expect(cells[2]).toHaveTextContent(token.light)
      expect(cells[3]).toHaveTextContent(token.dark)
    }
    const primary = screen.getByRole('cell', { name: '--primary' }).closest('tr')!
    expect(primary).toHaveTextContent('#0f766e')
    expect(primary).toHaveTextContent('#2bb5a8')
  })

  it('shows one card per preset', async () => {
    await renderPage()
    const names = screen
      .getAllByRole('region')
      .map((region) => region.getAttribute('aria-labelledby'))
    expect(names).toEqual(['preset-teal', 'preset-navy', 'preset-warm', 'preset-slate'])
  })

  it('links to Installation and Brand', async () => {
    await renderPage()
    expect(screen.getByRole('link', { name: 'Installation' })).toHaveAttribute(
      'href',
      '/docs/installation',
    )
    expect(screen.getByRole('link', { name: 'Brand' })).toHaveAttribute('href', '/docs/brand')
  })
})
