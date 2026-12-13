import { render, screen } from '@testing-library/react'
import type { TriageScale } from '@/components/triage-badge'
import { triageLevels } from '@/lib/medkit'
import {
  TriageBadgeScale,
  triageBadgeScaleName,
  triageBadgeScaleSegmentVariants,
  triageBadgeScaleVariants,
} from './triage-badge-scale'

const variants = ['default', 'soft', 'outline'] as const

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

const segments = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>('[data-slot="triage-badge-scale-segment"]'))

describe('TriageBadgeScale', () => {
  it('is one image named by the level, its place on the scale and its word', () => {
    for (const [level, word, status] of expected) {
      const { unmount } = render(<TriageBadgeScale level={level} />)
      const scale = screen.getByRole('img', { name: `Triage level ${level} of 5, ${word}` })
      expect(scale).toHaveAttribute('data-slot', 'triage-badge-scale')
      expect(scale).toHaveAttribute('data-level', String(level))
      expect(scale).toHaveAttribute('data-status', status)
      expect(scale).toHaveAttribute('title', `ESI level ${level}, ${word}`)
      unmount()
    }
  })

  it('draws all five levels in order with only the current one filled', () => {
    render(<TriageBadgeScale level={2} />)
    const scale = screen.getByRole('img')
    const steps = segments(scale)
    expect(steps.map((s) => s.textContent)).toEqual(['1', '2', '3', '4', '5'])
    expect(steps.filter((s) => s.dataset.current).map((s) => s.dataset.level)).toEqual(['2'])
    expect(steps[1]).toHaveClass('bg-medkit-critical')
    for (const i of [0, 2, 3, 4]) expect(steps[i]).toHaveClass('bg-muted', 'text-muted-foreground')
  })

  it('shows the word next to the scale in the tone of the level', () => {
    render(<TriageBadgeScale level={3} />)
    const word = screen.getByRole('img').querySelector('[data-slot="triage-badge-scale-word"]')
    expect(word).toHaveTextContent('Urgent')
    expect(word).toHaveClass('text-medkit-abnormal')
  })

  it('takes local words and a scale name, falling back to ESI words', () => {
    const { rerender } = render(<TriageBadgeScale level={2} scale={manchester} />)
    const scale = screen.getByRole('img', { name: 'Triage level 2 of 5, Very urgent' })
    expect(scale).toHaveAttribute('title', 'MTS level 2, Very urgent')
    rerender(<TriageBadgeScale level={5} scale={{ labels: { 1: 'Red' } }} />)
    expect(screen.getByRole('img')).toHaveAccessibleName('Triage level 5 of 5, Non-urgent')
    expect(screen.getByRole('img')).toHaveAttribute('title', 'ESI level 5, Non-urgent')
  })

  it('hides the word visually with showLabel false and keeps it in the name', () => {
    render(<TriageBadgeScale level={4} showLabel={false} />)
    const scale = screen.getByRole('img', { name: 'Triage level 4 of 5, Less urgent' })
    expect(scale.querySelector('[data-slot="triage-badge-scale-word"]')).toBeNull()
  })

  it('names any level with the helper', () => {
    expect(triageLevels.map((level) => triageBadgeScaleName(level))).toEqual(
      expected.map(([level, word]) => `Triage level ${level} of 5, ${word}`),
    )
  })

  it('is dense on request and forwards props and className', () => {
    render(<TriageBadgeScale level={1} dense className="ml-2" data-testid="scale" />)
    const scale = screen.getByTestId('scale')
    expect(scale).toHaveAttribute('data-dense', 'true')
    expect(scale).toHaveClass('ml-2')
    expect(segments(scale)[0]).toHaveClass('h-4')
  })

  it.each(variants)('the %s look shows the same scale', (variant) => {
    render(<TriageBadgeScale level={3} variant={variant} />)
    const scale = screen.getByRole('img', { name: 'Triage level 3 of 5, Urgent' })
    expect(scale).toHaveAttribute('data-variant', variant)
    expect(segments(scale)).toHaveLength(5)
    expect(segments(scale)[2]).toHaveAttribute('data-current', 'true')
    expect(segments(scale)[2]!.className).toMatch(/medkit-abnormal/)
    expect(segments(scale)[0]!.className).not.toMatch(/medkit/)
    expect(triageBadgeScaleVariants({ variant })).toContain('inline-flex')
    expect(triageBadgeScaleSegmentVariants({ variant, current: true, status: 'normal' })).toContain(
      'medkit-normal',
    )
  })
})
