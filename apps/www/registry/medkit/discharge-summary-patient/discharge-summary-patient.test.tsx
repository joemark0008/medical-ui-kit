import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { DischargeSummaryRecord } from '@/lib/medkit'
import {
  DischargeSummaryPatient,
  dischargeSummaryPatientVariants,
} from './discharge-summary-patient'

const variants = ['default', 'soft', 'plain'] as const

// Fictional admission.
const summary: DischargeSummaryRecord = {
  id: 'd1',
  patient: { id: 'p1', name: 'Maria Clara Santos', mrn: 'MRN-00042', dateOfBirth: '1990-04-12' },
  admittedAt: '2026-12-09T14:20:00Z',
  dischargedAt: '2026-12-12T10:00:00Z',
  attending: 'Dr Rosa Reyes',
  service: 'Cardiology',
  disposition: 'home-with-services',
  primaryDiagnosis: 'Decompensated heart failure',
  secondaryDiagnoses: ['Type 2 diabetes'],
  procedures: ['Transthoracic echocardiogram'],
  hospitalCourse: 'Admitted with breathlessness.\n\nWeight fell 2.4 kg over three days.',
  conditionAtDischarge: 'Stable, walking independently.',
  medications: [
    { name: 'Furosemide', instructions: '40 mg once daily', change: 'new' },
    { name: 'Metformin', instructions: '500 mg twice daily', change: 'continued' },
    { name: 'Ibuprofen', change: 'stopped', reason: 'kidney function' },
  ],
  followUp: [
    { with: 'Dr Rosa Reyes, Cardiology', when: '2026-12-26', note: 'Bring weight diary' },
    { with: 'Family doctor', when: 'In 1 week' },
  ],
  instructions: ['Weigh yourself every morning.', 'Limit fluids to 1.5 L a day.'],
  pendingResults: ['Thyroid function tests'],
  returnPrecautions: ['breathlessness at rest', 'weight gain of more than 2 kg in two days'],
  status: 'signed',
}

const card = (name: string) => screen.getByRole('region', { name })

describe('DischargeSummaryPatient', () => {
  it('is an article named by the friendly title with the patient and the stay in words', () => {
    render(<DischargeSummaryPatient summary={summary} />)
    const article = screen.getByRole('article', { name: 'Your hospital stay' })
    expect(article).toHaveAttribute('data-slot', 'discharge-summary-patient')
    expect(article).toHaveAttribute('data-variant', 'default')
    expect(article).toHaveTextContent('Maria Clara Santos')
    expect(article).toHaveTextContent('9 Dec 2026 to 12 Dec 2026 · 2 days in hospital')
  })

  it('puts the warning signs first, then the cards in reading order', () => {
    render(<DischargeSummaryPatient summary={summary} />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Come back or get help if',
      'What happened',
      'Your medicines',
      'Your follow-up appointments',
      'Things to do at home',
      'Results still to come',
      'Who looked after you',
    ])
    const warning = card('Come back or get help if')
    expect(warning).toHaveAttribute('data-tone', 'warning')
    expect(
      within(warning)
        .getAllByRole('listitem')
        .map((li) => li.textContent),
    ).toEqual(summary.returnPrecautions)
  })

  it('tells what happened with the record words only', () => {
    render(<DischargeSummaryPatient summary={summary} />)
    const happened = card('What happened')
    expect(within(happened).getByText('Decompensated heart failure')).toBeInTheDocument()
    expect(within(happened).getByText('Type 2 diabetes')).toBeInTheDocument()
    expect(within(happened).getByText('Transthoracic echocardiogram')).toBeInTheDocument()
    expect(within(happened).getByText('Weight fell 2.4 kg over three days.')).toBeInTheDocument()
    expect(within(happened).getByText('Stable, walking independently.')).toBeInTheDocument()
    expect(within(happened).getByText('Home with services')).toBeInTheDocument()
  })

  it('groups the medicines under plain words, new first and stopped last', () => {
    render(<DischargeSummaryPatient summary={summary} />)
    const medicines = card('Your medicines')
    expect(
      within(medicines)
        .getAllByRole('heading', { level: 4 })
        .map((h) => h.textContent),
    ).toEqual(['Start taking (new)', 'Keep taking', 'Stop taking'])
    const stop = within(medicines).getByRole('region', { name: 'Stop taking' })
    expect(within(stop).getByText('Ibuprofen')).toBeInTheDocument()
    expect(within(stop).getByText('kidney function')).toBeInTheDocument()
    expect(within(medicines).getByText('40 mg once daily')).toBeInTheDocument()
  })

  it('lists follow-up dates in words, home instructions numbered and pending results', () => {
    render(<DischargeSummaryPatient summary={summary} />)
    const followUp = card('Your follow-up appointments')
    expect(within(followUp).getByText('26 Dec 2026')).toBeInTheDocument()
    expect(within(followUp).getByText('In 1 week')).toBeInTheDocument()
    expect(within(followUp).getByText('Bring weight diary')).toBeInTheDocument()
    const home = card('Things to do at home')
    expect(within(home).getByRole('list').tagName).toBe('OL')
    expect(within(card('Results still to come')).getByText('Thyroid function tests')).toBeVisible()
  })

  it('names who looked after the patient and shows the contact slot', () => {
    render(<DischargeSummaryPatient summary={summary} contact={<p>Ward 4B: (02) 8123 4567</p>} />)
    const contacts = card('Who looked after you')
    expect(within(contacts).getByText('Dr Rosa Reyes')).toBeInTheDocument()
    expect(within(contacts).getByText('Cardiology')).toBeInTheDocument()
    expect(within(contacts).getByText('Ward 4B: (02) 8123 4567')).toBeInTheDocument()
  })

  it('leaves out empty cards and says a draft is not final in words', () => {
    render(
      <DischargeSummaryPatient
        summary={{
          admittedAt: '2026-12-09T14:20:00Z',
          dischargedAt: '2026-12-09T20:00:00Z',
          attending: 'Dr Rosa Reyes',
          disposition: 'home',
          primaryDiagnosis: 'Sprained ankle',
          hospitalCourse: '',
          status: 'draft',
        }}
      />,
    )
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'What happened',
      'Who looked after you',
    ])
    expect(screen.getByText('Draft: this summary is not final yet')).toBeInTheDocument()
    expect(screen.getByRole('article')).toHaveTextContent('5 hours in hospital')
  })

  it('prints from the Print button', async () => {
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    render(<DischargeSummaryPatient summary={summary} printable />)
    await userEvent.click(screen.getByRole('button', { name: 'Print' }))
    expect(print).toHaveBeenCalledOnce()
    print.mockRestore()
  })

  it('shows placeholders while loading', () => {
    render(<DischargeSummaryPatient summary={summary} loading />)
    const article = screen.getByRole('article', { name: 'Loading your hospital stay' })
    expect(article).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('Decompensated heart failure')).not.toBeInTheDocument()
  })

  it('forwards props and merges the class name', () => {
    render(<DischargeSummaryPatient summary={summary} id="take-home" className="max-w-3xl" dense />)
    const article = screen.getByRole('article')
    expect(article).toHaveAttribute('id', 'take-home')
    expect(article).toHaveClass('max-w-3xl')
    expect(article).toHaveAttribute('data-dense', 'true')
  })

  it.each(variants)('the %s look keeps every card and word', (variant) => {
    render(<DischargeSummaryPatient summary={summary} variant={variant} />)
    const article = screen.getByRole('article', { name: 'Your hospital stay' })
    expect(article).toHaveAttribute('data-variant', variant)
    expect(screen.getAllByRole('region', { name: /./ })).toHaveLength(7 + 3)
    expect(card('Come back or get help if')).toHaveTextContent('breathlessness at rest')
    expect(card('Your medicines')).toHaveTextContent('Furosemide')
    expect(dischargeSummaryPatientVariants({ variant })).toContain('@container/dsp')
  })
})
