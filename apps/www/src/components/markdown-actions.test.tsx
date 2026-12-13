import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { MarkdownActions } from './markdown-actions'

// The real builder imports the whole manifest; its output is covered by llm-docs.test.ts.
// Here only the button wiring is under test, so it gets a stub that loads instantly.
vi.mock('@/docs/llm-docs-build', () => ({
  itemPageMarkdown: (name: string) =>
    name === 'patient-banner'
      ? '# Patient Banner\n\nnpx shadcn@latest add @medkit/patient-banner\n'
      : undefined,
}))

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
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(1))
    expect(writeText.mock.calls[0]![0]).toContain('# Patient Banner')
    expect(await screen.findByRole('button', { name: 'Copied' })).toBeInTheDocument()
  })

  it('copies nothing for an unknown item', async () => {
    const user = userEvent.setup()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    render(<MarkdownActions name="no-such-item" />)
    await user.click(screen.getByRole('button', { name: 'Copy as Markdown' }))
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(writeText).not.toHaveBeenCalled()
  })
})
