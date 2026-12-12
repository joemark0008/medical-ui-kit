import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { PRESET_STORAGE_KEY, THEME_STORAGE_KEY } from '@/lib/theme'
import { ThemeToggle } from './theme-toggle'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  delete document.documentElement.dataset.preset
})

describe('ThemeToggle', () => {
  it('offers Light, Dark and System with System checked by default', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    await user.click(screen.getByRole('button', { name: 'Theme' }))
    const menu = await screen.findByRole('menu')
    const items = within(menu).getAllByRole('menuitemradio')
    expect(items.map((item) => item.textContent)).toEqual([
      'Light',
      'Dark',
      'System',
      'Default',
      'Navy',
      'Warm',
      'Slate',
    ])
    expect(within(menu).getByRole('menuitemradio', { name: 'Default' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    expect(within(menu).getByRole('menuitemradio', { name: 'System' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
  })

  it('choosing Dark darkens the document, stores the choice and shows it as checked', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    await user.click(screen.getByRole('button', { name: 'Theme' }))
    await user.click(await screen.findByRole('menuitemradio', { name: 'Dark' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')

    await user.click(screen.getByRole('button', { name: 'Theme' }))
    expect(await screen.findByRole('menuitemradio', { name: 'Dark' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
  })

  it('choosing a palette marks the document and stores it; Default clears it', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    await user.click(screen.getByRole('button', { name: 'Theme' }))
    await user.click(await screen.findByRole('menuitemradio', { name: 'Navy' }))
    expect(document.documentElement.dataset.preset).toBe('navy')
    expect(window.localStorage.getItem(PRESET_STORAGE_KEY)).toBe('navy')
    await user.click(screen.getByRole('button', { name: 'Theme' }))
    expect(await screen.findByRole('menuitemradio', { name: 'Navy' })).toHaveAttribute(
      'aria-checked',
      'true',
    )
    await user.click(screen.getByRole('menuitemradio', { name: 'Default' }))
    expect(document.documentElement.dataset.preset).toBeUndefined()
  })

  it('works from the keyboard', async () => {
    const user = userEvent.setup()
    render(<ThemeToggle />)
    screen.getByRole('button', { name: 'Theme' }).focus()
    await user.keyboard('{Enter}')
    await screen.findByRole('menu')
    // Opening with the keyboard focuses Light; one step down is Dark.
    await user.keyboard('{ArrowDown}{Enter}')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
  })
})
