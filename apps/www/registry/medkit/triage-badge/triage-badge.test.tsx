import { render, screen } from '@testing-library/react'
import { triageLevels } from '@/lib/medkit'
import { TriageBadge, triageBadgeVariants, type TriageScale } from './triage-badge'

const variants = ['default', 'solid', 'outline'] as const

// Fictional scale after the Manchester Triage System wording.
const manchester: TriageScale = {
  name: 'MTS',
  labels: { 1: 'Immediate', 2: 'Very urgent', 3: 'Urgent', 4: 'Standard', 5: 'Non-urgent' },
}

const expected = [
  [1, 'Resuscitation', 'critical'],
  [2, 'Emergent', 'critical'],
  [3, 'Urgent', 'abnormal'],
  [4, 'Less urgent', 'normal'],
  [5, 'Non-urgent', 'normal'],
] as const

describe('TriageBadge', () => {
  it('shows the number and the ESI word for every level with its status', () => {
    for (const [level, word, status] of expected) {
      const { unmount } = render(<TriageBadge level={level} />)
      const badge = screen.getByTitle(`ESI level ${level}, ${word}`)
      expect(badge).toHaveTextContent(`Triage level ${level}, ${word}`)
      expect(screen.getByText(String(level))).not.toHaveClass('sr-only')
      expect(screen.getByText(word)).not.toHaveClass('sr-only')
      expect(badge).toHaveAttribute('data-slot', 'triage-badge')
      expect(badge).toHaveAttribute('data-level', String(level))
      expect(badge).toHaveAttribute('data-status', status)
      unmount()
    }
  })

  it('is static: no role, not focusable', () => {
    render(<TriageBadge level={1} />)
    const badge = screen.getByTitle('ESI level 1, Resuscitation')
    expect(badge).not.toHaveAttribute('role')
    expect(badge).not.toHaveAttribute('tabindex')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('uses a custom scale: its words and its name, same status', () => {
    render(<TriageBadge level={2} scale={manchester} />)
    const badge = screen.getByTitle('MTS level 2, Very urgent')
    expect(badge).toHaveTextContent('Triage level 2, Very urgent')
    expect(badge).toHaveAttribute('data-status', 'critical')
    expect(screen.queryByText('Emergent')).not.toBeInTheDocument()
  })

  it('falls back to the ESI word and name when the scale leaves them out', () => {
    render(<TriageBadge level={4} scale={{ name: '', labels: { 1: 'Immediate' } }} />)
    expect(screen.getByTitle('ESI level 4, Less urgent')).toHaveTextContent(
      'Triage level 4, Less urgent',
    )
  })

  it('keeps the word for screen readers when showLabel is false', () => {
    render(<TriageBadge level={3} showLabel={false} />)
    const badge = screen.getByTitle('ESI level 3, Urgent')
    expect(badge).toHaveTextContent('Triage level 3, Urgent')
    expect(screen.getByText('3')).not.toHaveClass('sr-only')
    expect(screen.getByText('Urgent')).toHaveClass('sr-only')
  })

  it('keeps the same content in every variant and reports the look', () => {
    for (const variant of variants) {
      for (const level of triageLevels) {
        const { unmount } = render(<TriageBadge level={level} variant={variant} />)
        const badge = screen.getByText(String(level)).closest('[data-slot="triage-badge"]')
        expect(badge).toHaveAttribute('data-variant', variant)
        expect(badge).toHaveTextContent(`Triage level ${level}, `)
        expect(badge).not.toHaveAttribute('data-dense')
        unmount()
      }
    }
  })

  it('tints by default, fills when solid and only outlines when outline', () => {
    const { rerender } = render(<TriageBadge level={1} />)
    const badge = () => screen.getByTitle('ESI level 1, Resuscitation')
    expect(badge()).toHaveClass('bg-medkit-critical-soft', 'text-medkit-critical')

    rerender(<TriageBadge level={1} variant="solid" />)
    expect(badge()).toHaveClass('bg-medkit-critical', 'text-background')
    expect(badge()).not.toHaveClass('bg-medkit-critical-soft')

    rerender(<TriageBadge level={1} variant="outline" />)
    expect(badge()).toHaveClass('text-medkit-critical')
    expect(badge()).not.toHaveClass('bg-medkit-critical')
    expect(badge()).not.toHaveClass('bg-medkit-critical-soft')
  })

  it('is smaller when dense, with the same content', () => {
    render(<TriageBadge level={5} dense />)
    const badge = screen.getByTitle('ESI level 5, Non-urgent')
    expect(badge).toHaveAttribute('data-dense', 'true')
    expect(badge).toHaveClass('h-4')
    expect(badge).toHaveTextContent('Triage level 5, Non-urgent')
  })

  it('merges className and forwards other props to the root', () => {
    render(<TriageBadge level={2} className="ml-2" id="acuity-7" />)
    const badge = screen.getByTitle('ESI level 2, Emergent')
    expect(badge).toHaveClass('ml-2', 'font-semibold')
    expect(badge).toHaveAttribute('id', 'acuity-7')
  })

  it('exports the variant classes for consumers composing their own badge', () => {
    expect(triageBadgeVariants({ variant: 'solid', status: 'abnormal' })).toContain(
      'bg-medkit-abnormal',
    )
    expect(triageBadgeVariants({ variant: 'outline', status: 'normal', dense: true })).toContain(
      'h-4',
    )
  })
})
