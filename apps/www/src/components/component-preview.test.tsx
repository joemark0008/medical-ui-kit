import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ComponentPreview } from './component-preview'

vi.mock('@/components/code-block', () => ({
  CodeBlock: ({ code }: { code: string }) => <pre>{code}</pre>,
}))

function renderPreview() {
  return render(
    <ComponentPreview
      name="patient-banner"
      title="Patient Banner"
      source="export const Source = 1"
      demoSource="export const Demo = 1"
    />,
  )
}

describe('ComponentPreview', () => {
  it('embeds the bare preview page for the item', () => {
    renderPreview()
    const frame = screen.getByTitle('Preview of Patient Banner')
    expect(frame).toHaveAttribute('src', '/preview/patient-banner')
    expect(screen.getByRole('link', { name: 'Open fullscreen preview' })).toHaveAttribute(
      'href',
      '/fullscreen/patient-banner?viewport=desktop',
    )
  })

  it('defaults to the desktop viewport', () => {
    renderPreview()
    expect(screen.getByRole('radio', { name: 'Desktop' })).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByTitle('Preview of Patient Banner').parentElement).toHaveStyle({
      width: '100%',
    })
  })

  it('narrows the frame for mobile and tablet', async () => {
    const user = userEvent.setup()
    renderPreview()
    const frameWrapper = () => screen.getByTitle('Preview of Patient Banner').parentElement

    await user.click(screen.getByRole('radio', { name: 'Mobile' }))
    expect(screen.getByRole('radio', { name: 'Mobile' })).toHaveAttribute('aria-checked', 'true')
    expect(frameWrapper()).toHaveStyle({ width: '375px' })
    expect(screen.getByRole('link', { name: 'Open fullscreen preview' })).toHaveAttribute(
      'href',
      '/fullscreen/patient-banner?viewport=mobile',
    )

    await user.click(screen.getByRole('radio', { name: 'Tablet' }))
    expect(frameWrapper()).toHaveStyle({ width: '768px' })
  })

  it('keeps a viewport selected when the active item is clicked again', async () => {
    const user = userEvent.setup()
    renderPreview()
    await user.click(screen.getByRole('radio', { name: 'Mobile' }))
    await user.click(screen.getByRole('radio', { name: 'Mobile' }))
    expect(screen.getByRole('radio', { name: 'Mobile' })).toHaveAttribute('aria-checked', 'true')
  })
})
