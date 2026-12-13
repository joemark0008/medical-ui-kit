import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { findPreset } from '@/lib/presets'
import { PRESET_STORAGE_KEY } from '@/lib/theme'
import { PresetCard } from './preset-card'

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  delete document.documentElement.dataset.preset
})

describe('PresetCard', () => {
  it('shows the palette for the appearance in force with its install command', () => {
    render(<PresetCard preset="navy" />)
    const navy = findPreset('navy')
    expect(screen.getByRole('region', { name: 'Navy theme' })).toBeInTheDocument()
    expect(screen.getByText(navy.light.primary)).toBeInTheDocument()
    expect(screen.getByText('npx shadcn@latest add @medkit/theme-navy')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Copy code' })).toBeInTheDocument()
  })

  it('previews the preset on the site and shows it as pressed', async () => {
    const user = userEvent.setup()
    render(<PresetCard preset="warm" />)
    const button = screen.getByRole('button', { name: 'Preview on this site' })
    expect(button).toHaveAttribute('aria-pressed', 'false')
    await user.click(button)
    expect(document.documentElement.dataset.preset).toBe('warm')
    expect(window.localStorage.getItem(PRESET_STORAGE_KEY)).toBe('warm')
    expect(screen.getByRole('button', { name: 'Previewing' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('marks the house palette as the default', () => {
    render(<PresetCard preset="teal" />)
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Teal theme · default')
  })
})
