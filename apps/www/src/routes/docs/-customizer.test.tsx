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
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CUSTOM_STORAGE_KEY, PRESET_STORAGE_KEY } from '@/lib/theme'
import { Route as CustomizerRoute } from './customizer'

vi.mock('@/components/code-viewer', () => ({
  CodeViewer: ({ code }: { code: string }) => <pre>{code}</pre>,
}))

beforeEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.preset
  document.getElementById('medkit-custom-theme')?.remove()
})

async function renderPage(path = '/docs/customizer') {
  const rootRoute = createRootRoute({ component: () => <Outlet /> })
  const Page = CustomizerRoute.options.component!
  const routeTree = rootRoute.addChildren([
    createRoute({
      getParentRoute: () => rootRoute,
      path: '/docs/customizer',
      validateSearch: CustomizerRoute.options.validateSearch,
      component: Page,
    }),
    createRoute({ getParentRoute: () => rootRoute, path: '/docs/$slug' }),
  ])
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  })
  render(<RouterProvider router={router} />)
  await screen.findByRole('heading', { level: 1, name: 'Customizer' }, { timeout: 15000 })
  return router
}

describe('Customizer page', { timeout: 30000 }, () => {
  it('opens on the house look with a preview of real components', async () => {
    await renderPage()
    expect(screen.getByLabelText('Primary colour')).toHaveValue('#0f766e')
    expect(screen.getByRole('radio', { name: 'Default' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'Tight' })).toHaveAttribute('aria-checked', 'true')
    const preview = screen.getByRole('region', { name: 'Component preview' })
    expect(within(preview).getAllByText('Maria Clara Santos').length).toBeGreaterThan(0)
    expect(within(preview).getByRole('table')).toBeInTheDocument()
    expect(preview.style.getPropertyValue('--primary')).toBe('#0f766e')
    expect(screen.getByText(/Light: .* passes AA/)).toBeInTheDocument()
  })

  it('reads the design from the address and writes changes back without history entries', async () => {
    const user = userEvent.setup()
    const router = await renderPage('/docs/customizer?preset=navy&radius=round&sans=system')
    expect(screen.getByLabelText('Primary colour')).toHaveValue('#1e40af')
    expect(screen.getByRole('radio', { name: 'Round' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByRole('radio', { name: 'System sans' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    const preview = screen.getByRole('region', { name: 'Component preview' })
    expect(preview.style.getPropertyValue('--radius-lg')).toBe('12px')

    const hex = screen.getByLabelText('Primary colour')
    await user.clear(hex)
    await user.type(hex, '#7e22ce')
    expect(preview.style.getPropertyValue('--primary')).toBe('#7e22ce')
    expect(router.state.location.search).toMatchObject({ preset: 'navy', primary: '7e22ce' })
    expect(router.history.length).toBe(1)
    expect(screen.getByText(/--primary: #7e22ce;/)).toBeInTheDocument()
  })

  it('keeps the last valid colour while the hex field is invalid', async () => {
    const user = userEvent.setup()
    await renderPage()
    const hex = screen.getByLabelText('Primary colour')
    await user.clear(hex)
    await user.type(hex, '#12')
    expect(hex).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText(/Six hex digits/)).toBeInTheDocument()
    expect(
      screen.getByRole('region', { name: 'Component preview' }).style.getPropertyValue('--primary'),
    ).toBe('#0f766e')
  })

  it('switches the preview between light and dark without touching the site', async () => {
    const user = userEvent.setup()
    await renderPage()
    const preview = screen.getByRole('region', { name: 'Component preview' })
    expect(preview).not.toHaveClass('dark')
    await user.click(screen.getByRole('radio', { name: 'Dark' }))
    expect(preview).toHaveClass('dark')
    expect(preview.style.getPropertyValue('--background')).not.toBe('#ffffff')
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('applies the design to the site and resets to the preset', async () => {
    const user = userEvent.setup()
    await renderPage('/docs/customizer?preset=warm&primary=7e22ce')
    await user.click(screen.getByRole('button', { name: 'Apply to this site' }))
    expect(document.documentElement.dataset.preset).toBe('custom')
    expect(document.getElementById('medkit-custom-theme')?.textContent).toContain(
      '[data-preset="custom"] {',
    )
    expect(JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY)!).design).toMatchObject({
      preset: 'warm',
      primary: '#7e22ce',
    })
    expect(screen.getByRole('button', { name: /Applied to this site/ })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(screen.getByRole('button', { name: 'Reset' }))
    expect(window.localStorage.getItem(PRESET_STORAGE_KEY)).toBe('warm')
    expect(document.documentElement.dataset.preset).toBe('warm')
    expect(document.getElementById('medkit-custom-theme')).toBeNull()
  })

  it('warns in plain words when text on the primary fails AA', async () => {
    await renderPage('/docs/customizer?primary=7a7a7a')
    expect(screen.getByText(/Light: .* below AA/)).toBeInTheDocument()
  })
})
