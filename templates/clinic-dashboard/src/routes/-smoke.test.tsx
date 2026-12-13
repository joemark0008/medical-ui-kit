import { render, screen } from '@testing-library/react'
import { RouterProvider, createMemoryHistory, createRouter } from '@tanstack/react-router'
import { routeTree } from '@/routeTree.gen'
import { authContext } from '@/context/auth'

async function renderAt(path: string) {
  const router = createRouter({
    routeTree,
    context: authContext,
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router} />)
  await router.load()
  return router
}

beforeEach(() => localStorage.clear())

it('sends a visitor without a session to the sign-in page', async () => {
  const router = await renderAt('/')
  expect(await screen.findByRole('heading', { level: 1, name: /sign in/i })).toBeInTheDocument()
  expect(router.state.location.pathname).toBe('/sign-in')
})
