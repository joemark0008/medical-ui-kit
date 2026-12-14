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
import { Route as AiRoute } from './ai'

vi.mock('@/components/code-viewer', () => ({
  CodeViewer: ({ code }: { code: string }) => <pre>{code}</pre>,
}))

async function renderPage() {
  const rootRoute = createRootRoute({ component: () => <Outlet /> })
  const Page = AiRoute.options.component!
  const routeTree = rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/ai', component: Page }),
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/$slug' }),
  ])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/docs/ai'] }),
  })
  render(<RouterProvider router={router} />)
  await screen.findByRole('heading', { level: 1, name: 'AI tools' }, { timeout: 15000 })
}

describe('AI tools page', { timeout: 30000 }, () => {
  it('links the Markdown docs, the skill install and the registry setup', async () => {
    await renderPage()
    expect(screen.getByRole('link', { name: '/llms.txt' })).toHaveAttribute('href', '/llms.txt')
    expect(screen.getByRole('link', { name: '/llms-full.txt' })).toHaveAttribute(
      'href',
      '/llms-full.txt',
    )
    expect(screen.getByRole('link', { name: '/docs/agent-skill.md' })).toBeInTheDocument()
    expect(screen.getByText('npx shadcn@latest add @medkit/agent-skill')).toBeInTheDocument()
    expect(screen.getByText(/"@medkit": "https:\/\/medical-ui-kit/)).toBeInTheDocument()
    expect(screen.getByText(/Docs for agents: https:\/\/medical-ui-kit/)).toBeInTheDocument()
  })
})
