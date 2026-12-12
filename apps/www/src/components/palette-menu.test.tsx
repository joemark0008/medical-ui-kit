import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { PRESET_STORAGE_KEY } from '@/lib/theme'
import { PaletteMenu } from './palette-menu'

beforeEach(() => {
  window.localStorage.clear()
  delete document.documentElement.dataset.preset
})

describe('PaletteMenu', () => {
  it('names the palette in force and lists every preset', async () => {
    const user = userEvent.setup()
    render(<PaletteMenu />)
    const trigger = screen.getByRole('button', { name: /Palette: Default/ })
    await user.click(trigger)
    const menu = await screen.findByRole('menu')
    expect(
      within(menu)
        .getAllByRole('menuitemradio')
        .map((item) => item.textContent),
    ).toEqual(['Default', 'Navy', 'Warm', 'Slate'])
  })

  it('previews the chosen preset on the site', async () => {
    const user = userEvent.setup()
    render(<PaletteMenu />)
    await user.click(screen.getByRole('button', { name: /Palette/ }))
    await user.click(await screen.findByRole('menuitemradio', { name: 'Slate' }))
    expect(document.documentElement.dataset.preset).toBe('slate')
    expect(window.localStorage.getItem(PRESET_STORAGE_KEY)).toBe('slate')
    expect(screen.getByRole('button', { name: /Palette: Slate/ })).toBeInTheDocument()
  })
})
