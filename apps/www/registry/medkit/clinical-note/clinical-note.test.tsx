import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { soapSections, type ClinicalNoteRecord } from '@/lib/medkit'
import {
  ClinicalNote,
  NoteSectionBlock,
  clinicalNoteVariants,
  noteParagraphs,
} from './clinical-note'

const variants = ['default', 'plain', 'outline'] as const

// Fictional note.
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
  tags: ['Cardiology', 'Day 3'],
  sections: soapSections({
    subjective: 'Feels better.\nSlept through the night.',
    objective: 'Afebrile, HR 72, BP 118/76.\n\nChest clear.',
    assessment: 'Improving.',
    plan: 'Continue current treatment.\nReview tomorrow.',
  }),
}

const draft: ClinicalNoteRecord = {
  id: 'n2',
  title: 'Ward round',
  kind: 'nursing',
  author: 'RN Ana Bonifacio',
  authoredAt: '2026-12-12T14:00:00Z',
  status: 'draft',
  sections: [{ heading: 'Note', body: 'Patient mobilised to chair.' }],
}

describe('ClinicalNote', () => {
  it('is an article named by the title, defaulting to the kind word, with a byline', () => {
    render(<ClinicalNote note={signed} timeZone="UTC" />)
    const article = screen.getByRole('article', { name: 'Progress note' })
    expect(article).toHaveAttribute('data-slot', 'clinical-note')
    expect(article).toHaveAttribute('data-status', 'signed')
    expect(screen.getByRole('heading', { level: 3 })).toHaveTextContent('Progress note')
    expect(article).toHaveTextContent('Dr Rosa Reyes, Attending physician · 12 Dec 2026, 08:30')
  })

  it('shows the status as a word with the signing and cosigning lines, and tags', () => {
    render(<ClinicalNote note={signed} timeZone="UTC" />)
    expect(screen.getByText('Signed')).toHaveClass('text-medkit-normal')
    expect(screen.getByRole('article')).toHaveTextContent(
      'Signed 12 Dec 2026, 09:05 · Cosigned by Dr Pedro Santos 12 Dec 2026, 10:00',
    )
    expect(screen.getByText('Cardiology')).toBeInTheDocument()
    expect(screen.getByText('Day 3')).toBeInTheDocument()
  })

  it('renders every section as a labelled region with paragraphs and kept line breaks', () => {
    render(<ClinicalNote note={signed} />)
    expect(screen.getAllByRole('heading', { level: 4 }).map((h) => h.textContent)).toEqual([
      'Subjective',
      'Objective',
      'Assessment',
      'Plan',
    ])
    const objective = screen.getByRole('region', { name: 'Objective' })
    const paragraphs = within(objective).getAllByText(/./, { selector: 'p' })
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0]).toHaveTextContent('Afebrile, HR 72, BP 118/76.')
    expect(paragraphs[0]).toHaveClass('whitespace-pre-line')
    expect(paragraphs[1]).toHaveTextContent('Chest clear.')
    expect(screen.getByRole('region', { name: 'Subjective' })).toHaveTextContent(
      'Slept through the night.',
    )
  })

  it('shows a draft as abnormal with its title and kind word', () => {
    render(<ClinicalNote note={draft} timeZone="UTC" />)
    const article = screen.getByRole('article', { name: 'Ward round' })
    expect(article).toHaveTextContent('Nursing note')
    expect(screen.getByText('Draft')).toHaveClass('text-medkit-abnormal')
    expect(article).toHaveTextContent('RN Ana Bonifacio · 12 Dec 2026, 14:00')
  })

  it('shows no status word when the record has none, and "No content" for empty notes', () => {
    render(
      <ClinicalNote
        note={{ author: 'Dr Reyes', authoredAt: '2026-12-12T08:00:00Z', sections: [] }}
      />,
    )
    const article = screen.getByRole('article', { name: 'Note' })
    expect(article).not.toHaveAttribute('data-status')
    expect(screen.queryByText('Draft')).not.toBeInTheDocument()
    expect(screen.queryByText('Signed')).not.toBeInTheDocument()
    expect(article).toHaveTextContent('No content')
  })

  it('collapses and expands the sections with a labelled control', async () => {
    const user = userEvent.setup()
    render(<ClinicalNote note={signed} collapsible defaultCollapsed />)
    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('data-collapsed', 'true')
    expect(screen.queryByRole('region', { name: 'Plan' })).not.toBeInTheDocument()
    const control = screen.getByRole('button', { name: 'Show note' })
    expect(control).toHaveAttribute('aria-expanded', 'false')
    await user.click(control)
    expect(screen.getByRole('region', { name: 'Plan' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
    expect(article).not.toHaveAttribute('data-collapsed')
  })

  it('keeps title, byline, status and sections in dense mode and drops signing lines and tags', () => {
    render(<ClinicalNote note={signed} timeZone="UTC" dense />)
    const article = screen.getByRole('article', { name: 'Progress note' })
    expect(article).toHaveAttribute('data-dense', 'true')
    expect(screen.getByText('Signed')).toBeInTheDocument()
    expect(article).toHaveTextContent('Dr Rosa Reyes, Attending physician · 12 Dec 2026, 08:30')
    expect(article).not.toHaveTextContent('Cosigned')
    expect(screen.queryByText('Cardiology')).not.toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
  })

  it('renders the same note in every variant and reports the look', () => {
    for (const variant of variants) {
      const { unmount } = render(<ClinicalNote note={signed} variant={variant} />)
      const article = screen.getByRole('article', { name: 'Progress note' })
      expect(article).toHaveAttribute('data-variant', variant)
      expect(screen.getAllByRole('heading', { level: 4 })).toHaveLength(4)
      expect(screen.getByText('Signed')).toBeInTheDocument()
      unmount()
    }
  })

  it('shows placeholders while loading', () => {
    render(<ClinicalNote note={signed} loading />)
    const article = screen.getByRole('article', { name: 'Loading note' })
    expect(article).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('Progress note')).not.toBeInTheDocument()
  })

  it('takes actions, merges className and forwards props', () => {
    render(
      <ClinicalNote
        note={signed}
        actions={<button type="button">Print</button>}
        className="mt-4"
        id="note-1"
      />,
    )
    const article = screen.getByRole('article', { name: 'Progress note' })
    expect(article).toHaveClass('mt-4')
    expect(article).toHaveAttribute('id', 'note-1')
    expect(screen.getByRole('button', { name: 'Print' })).toBeInTheDocument()
  })

  it('exports the variant classes and the paragraph splitter', () => {
    expect(clinicalNoteVariants({ variant: 'plain' })).not.toContain('ring-1')
    expect(clinicalNoteVariants({ variant: 'outline' })).toContain('ring-1')
    expect(noteParagraphs('a\r\nb\r\n\r\n  c  \n\n\n')).toEqual(['a\nb', 'c'])
    expect(noteParagraphs('   ')).toEqual([])
  })
})

describe('NoteSectionBlock', () => {
  it('renders a section with an empty body as "No content"', () => {
    render(<NoteSectionBlock section={{ heading: 'Plan', body: '' }} />)
    expect(screen.getByRole('region', { name: 'Plan' })).toHaveTextContent('No content')
  })
})
