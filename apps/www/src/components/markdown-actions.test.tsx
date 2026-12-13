import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { MarkdownActions } from './markdown-actions'

describe('MarkdownActions', () => {
  it('copies the item page as Markdown and links to it', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    render(<MarkdownActions name="patient-banner" />)
    expect(screen.getByRole('link', { name: /Open Markdown/ })).toHaveAttribute(
      'href',
      '/docs/patient-banner.md',
    )
    await user.click(screen.getByRole('button', { name: 'Copy as Markdown' }))
    // The Markdown module (the whole manifest) loads on demand, so the first copy takes a moment.
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1), { timeout: 25_000 })
    expect(writeText.mock.calls[0]![0]).toContain('# Patient Banner')
    expect(writeText.mock.calls[0]![0]).toContain('npx shadcn@latest add @medkit/patient-banner')
  }, 30_000)
})
