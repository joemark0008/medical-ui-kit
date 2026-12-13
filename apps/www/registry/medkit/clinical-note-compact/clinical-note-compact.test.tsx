import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { soapSections, type ClinicalNoteRecord } from '@/lib/medkit'
import {
  ClinicalNoteCompact,
  clinicalNoteCompactVariants,
  noteFirstLine,
} from './clinical-note-compact'

const variants = ['default', 'plain', 'muted'] as const

// Fictional notes.
const signed: ClinicalNoteRecord = {
  id: 'n1',
  kind: 'progress',
  author: 'Dr Rosa Reyes',
  authorRole: 'Attending physician',
  authoredAt: '2026-12-12T08:30:00Z',
  status: 'signed',
  signedAt: '2026-12-12T09:05:00Z',
  cosigner: 'Dr Pedro Santos',
  cosignedAt: '2026-12-12T10:00:00Z',
  tags: ['Cardiology'],
  sections: soapSections({
    subjective: 'Feels better.\nSlept through the night.',
    objective: 'Afebrile, HR 72, BP 118/76.\n\nChest clear.',
    assessment: 'Improving.',
    plan: 'Continue current treatment.\nReview tomorrow.',
  }),
}

const draft: ClinicalNoteRecord = {
  title: 'Ward round',
  kind: 'nursing',
  author: 'RN Ana Bonifacio',
  authoredAt: '2026-12-12T14:00:00Z',
  status: 'draft',
  sections: [{ heading: 'Note', body: 'Patient mobilised to chair.' }],
}

function section(heading: string) {
  return screen.getByText(heading, { selector: 'dt' }).nextElementSibling as HTMLElement
}

describe('ClinicalNoteCompact', () => {
  it('shows one header line: kind as title, author and role, time and status word', () => {
    render(<ClinicalNoteCompact note={signed} timeZone="UTC" />)
    const article = screen.getByRole('article', { name: 'Progress note' })
    expect(article).toHaveAttribute('data-slot', 'clinical-note-compact')
    expect(article).toHaveAttribute('data-status', 'signed')
    expect(within(article).getByRole('heading', { level: 3 })).toHaveTextContent('Progress note')
    expect(screen.getByText('Dr Rosa Reyes, Attending physician')).toBeInTheDocument()
    expect(screen.getByText('12 Dec 2026, 08:30')).toHaveAttribute(
      'dateTime',
      '2026-12-12T08:30:00.000Z',
    )
    expect(screen.getByText('Signed')).toHaveClass('text-medkit-normal')
  })

  it('starts on the summary: heading and first line of each section', () => {
    render(<ClinicalNoteCompact note={signed} timeZone="UTC" />)
    expect(section('Subjective')).toHaveTextContent('Feels better. …')
    expect(screen.queryByText(/Slept through the night/)).not.toBeInTheDocument()
    expect(section('Assessment')).toHaveTextContent(/^Improving\.$/)
  })

  it('expands to the full note and back with the button (keyboard)', async () => {
    const user = userEvent.setup()
    render(<ClinicalNoteCompact note={signed} timeZone="UTC" />)
    const toggle = screen.getByRole('button', { name: 'Show full note' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    toggle.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: 'Show summary' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(section('Subjective')).toHaveTextContent('Feels better. Slept through the night.')
    expect(section('Objective').querySelectorAll('p')).toHaveLength(2)
    await user.keyboard(' ')
    expect(screen.getByRole('button', { name: 'Show full note' })).toBeInTheDocument()
  })

  it('ends with the signing and cosigning lines and tags', () => {
    render(<ClinicalNoteCompact note={signed} timeZone="UTC" />)
    const footer = screen.getByRole('article').querySelector('[data-slot="note-signing"]')
    expect(footer).toHaveTextContent('Signed 12 Dec 2026, 09:05')
    expect(footer).toHaveTextContent('Cosigned by Dr Pedro Santos 12 Dec 2026, 10:00')
    expect(within(footer as HTMLElement).getByText('Cardiology')).toBeInTheDocument()
  })

  it('uses the title with the kind word beside it, marks a draft and needs no toggle for one-liners', () => {
    render(<ClinicalNoteCompact note={draft} timeZone="UTC" />)
    expect(screen.getByRole('article', { name: 'Ward round' })).toBeInTheDocument()
    expect(screen.getByText('Nursing note')).toBeInTheDocument()
    expect(screen.getByText('Draft')).toHaveClass('text-medkit-abnormal')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.getByRole('article').querySelector('footer')).toBeNull()
  })

  it('shows the full note when not collapsible or not collapsed', () => {
    const { unmount } = render(
      <ClinicalNoteCompact note={signed} timeZone="UTC" collapsible={false} />,
    )
    expect(screen.getByText(/Slept through the night/)).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    unmount()
    render(<ClinicalNoteCompact note={signed} timeZone="UTC" defaultCollapsed={false} />)
    expect(screen.getByRole('button', { name: 'Show summary' })).toBeInTheDocument()
  })

  it('says "No content" for an empty note and an empty section', () => {
    const { rerender } = render(
      <ClinicalNoteCompact note={{ ...draft, sections: [] }} timeZone="UTC" />,
    )
    expect(screen.getByText('No content')).toBeInTheDocument()
    rerender(
      <ClinicalNoteCompact
        note={{ ...draft, sections: [{ heading: 'Note', body: ' ' }] }}
        timeZone="UTC"
      />,
    )
    expect(section('Note')).toHaveTextContent('No content')
  })

  it('renders a loading placeholder', () => {
    render(<ClinicalNoteCompact note={signed} loading />)
    const article = screen.getByRole('article', { name: 'Loading note' })
    expect(article).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('Progress note')).not.toBeInTheDocument()
  })

  it('renders actions and forwards props', () => {
    render(
      <ClinicalNoteCompact
        note={signed}
        id="note-1"
        className="my-note"
        actions={<button type="button">Open</button>}
      />,
    )
    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('id', 'note-1')
    expect(article).toHaveClass('my-note')
    expect(within(article).getByRole('button', { name: 'Open' })).toBeInTheDocument()
  })

  it('finds the first line and whether more follows', () => {
    expect(noteFirstLine('\n  One\nTwo')).toEqual({ line: 'One', more: true })
    expect(noteFirstLine('Only')).toEqual({ line: 'Only', more: false })
  })

  it.each(variants)('%s variant shows the same content', (variant) => {
    render(<ClinicalNoteCompact note={signed} timeZone="UTC" variant={variant} dense />)
    const article = screen.getByRole('article', { name: 'Progress note' })
    expect(article).toHaveAttribute('data-variant', variant)
    expect(article).toHaveAttribute('data-dense', 'true')
    expect(screen.getByText('Signed')).toBeInTheDocument()
    expect(section('Plan')).toHaveTextContent('Continue current treatment. …')
    expect(screen.getByRole('button', { name: 'Show full note' })).toBeInTheDocument()
    expect(clinicalNoteCompactVariants({ variant })).toContain('flex')
  })
})
