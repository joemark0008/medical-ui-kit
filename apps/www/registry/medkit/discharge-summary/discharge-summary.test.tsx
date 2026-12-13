import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { DischargeSummaryRecord } from '@/lib/medkit'
import {
  DischargeSummary,
  courseParagraphs,
  dischargeSummaryVariants,
  formatFollowUpWhen,
} from './discharge-summary'

const variants = ['default', 'plain', 'outline'] as const
const now = new Date('2026-12-15T00:00:00Z')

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
  secondaryDiagnoses: ['Type 2 diabetes', 'Hypertension'],
  procedures: ['Transthoracic echocardiogram'],
  hospitalCourse:
    'Admitted with breathlessness and ankle swelling.\nTreated with intravenous diuretics.\n\nWeight fell 2.4 kg over three days.',
  conditionAtDischarge: 'Stable, mobilising independently.',
  medications: [
    { name: 'Furosemide', instructions: '40 mg once daily', change: 'new' },
    { name: 'Metformin', instructions: '500 mg twice daily', change: 'continued' },
    {
      name: 'Amlodipine',
      instructions: '5 mg once daily',
      change: 'changed',
      reason: 'dose halved',
    },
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
  signedAt: '2026-12-12T11:30:00Z',
  cosigner: 'Dr Pedro Santos',
}

const section = (name: string) => screen.getByRole('region', { name })

describe('helpers', () => {
  it('splits the hospital course into paragraphs and formats follow-up dates', () => {
    expect(courseParagraphs(summary.hospitalCourse)).toHaveLength(2)
    expect(formatFollowUpWhen('2026-12-26')).toBe('26 Dec 2026')
    expect(formatFollowUpWhen(new Date('2026-12-26T00:00:00Z'))).toBe('26 Dec 2026')
    expect(formatFollowUpWhen('In 1 week')).toBe('In 1 week')
  })
})

describe('DischargeSummary', () => {
  it('is an article named by the title with the status word and the admission dates', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    const article = screen.getByRole('article', { name: 'Discharge summary' })
    expect(article).toHaveAttribute('data-slot', 'discharge-summary')
    expect(article).toHaveAttribute('data-status', 'signed')
    expect(screen.getByText('Signed', { selector: '[data-slot="discharge-status"]' })).toHaveClass(
      'text-medkit-normal',
    )
    expect(article).toHaveTextContent(
      'Dr Rosa Reyes · Cardiology · 9 Dec 2026, 14:20 – 12 Dec 2026, 10:00',
    )
  })

  it('renders the sections in order and leaves the patient out by default', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Admission',
      'Diagnoses',
      'Procedures',
      'Hospital course',
      'Condition at discharge',
      'Medications',
      'Follow-up',
      'Instructions',
      'Pending results',
      'Return precautions',
      'Signature',
    ])
    expect(screen.queryByText('MRN-00042')).not.toBeInTheDocument()
  })

  it('shows the patient as a definition list when asked', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" showPatient />)
    const patient = section('Patient')
    expect(within(patient).getByText('Maria Clara Santos')).toBeInTheDocument()
    expect(within(patient).getByText('MRN-00042')).toBeInTheDocument()
    expect(within(patient).getByText('12 Apr 1990 (36 y)')).toBeInTheDocument()
  })

  it('lists admission facts, the length of stay and the disposition in words', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    const admission = section('Admission')
    expect(within(admission).getByText('2 d')).toBeInTheDocument()
    expect(within(admission).getByText('Home with services')).toBeInTheDocument()
    expect(within(admission).getByText('Dr Rosa Reyes')).toBeInTheDocument()
  })

  it('puts the primary diagnosis in bold and the rest in a list, with paragraphs for the course', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    expect(screen.getByText('Decompensated heart failure')).toHaveClass('font-semibold')
    expect(within(section('Diagnoses')).getAllByRole('listitem')).toHaveLength(2)
    const paragraphs = within(section('Hospital course')).getAllByText(/./, { selector: 'p' })
    expect(paragraphs).toHaveLength(2)
    expect(paragraphs[0]).toHaveClass('whitespace-pre-line')
  })

  it('groups medications by change with the change word as a badge', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    const medications = section('Medications')
    const groups = medications.querySelectorAll('[data-slot="discharge-medication-group"]')
    expect([...groups].map((g) => g.getAttribute('data-change'))).toEqual([
      'new',
      'changed',
      'continued',
      'stopped',
    ])
    expect(within(medications).getAllByRole('heading', { level: 4 })[0]).toHaveTextContent('New')
    expect(within(medications).getByText('Amlodipine').closest('li')).toHaveTextContent(
      'Amlodipine — 5 mg once daily (dose halved)',
    )
    expect(within(medications).getByText('Ibuprofen').closest('li')).toHaveTextContent(
      'Ibuprofen (kidney function)',
    )
  })

  it('lists follow-up, instructions, pending results and precautions with the lead words', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    expect(section('Follow-up')).toHaveTextContent(
      'Dr Rosa Reyes, Cardiology — 26 Dec 2026 · Bring weight diary',
    )
    expect(section('Follow-up')).toHaveTextContent('Family doctor — In 1 week')
    const instructions = section('Instructions')
    expect(instructions.querySelector('ol')).not.toBeNull()
    expect(within(instructions).getAllByRole('listitem')).toHaveLength(2)
    expect(section('Pending results')).toHaveTextContent('Thyroid function tests')
    const precautions = within(section('Return precautions')).getAllByRole('listitem')
    expect(precautions).toHaveLength(2)
    expect(precautions[0]).toHaveTextContent('Seek care if breathlessness at rest')
    expect(precautions[0]?.querySelector('svg')).not.toBeNull()
  })

  it('shows the signature with status, time and cosigner', () => {
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" />)
    const signature = section('Signature')
    expect(within(signature).getByText('Signed', { selector: 'dd' })).toBeInTheDocument()
    expect(within(signature).getByText('12 Dec 2026, 11:30')).toBeInTheDocument()
    expect(within(signature).getByText('Dr Pedro Santos')).toBeInTheDocument()
  })

  it('omits empty sections', () => {
    const minimal: DischargeSummaryRecord = {
      admittedAt: '2026-12-09T14:20:00Z',
      dischargedAt: '2026-12-12T10:00:00Z',
      attending: 'Dr Rosa Reyes',
      disposition: 'home',
      primaryDiagnosis: 'Community-acquired pneumonia',
      hospitalCourse: 'Treated with oral antibiotics.',
    }
    render(<DischargeSummary summary={minimal} now={now} timeZone="UTC" />)
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Admission',
      'Diagnoses',
      'Hospital course',
    ])
    expect(screen.getByRole('article')).not.toHaveAttribute('data-status')
  })

  it('makes sections collapsible with their headings as triggers, open at first', async () => {
    const user = userEvent.setup()
    render(<DischargeSummary summary={summary} now={now} timeZone="UTC" collapsible />)
    const trigger = screen.getByRole('button', { name: 'Hospital course' })
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('Weight fell 2.4 kg over three days.')).toBeVisible()
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('Weight fell 2.4 kg over three days.')).not.toBeInTheDocument()
  })

  it('offers a Print button that prints, next to the actions', async () => {
    const user = userEvent.setup()
    const print = vi.fn()
    vi.stubGlobal('print', print)
    render(
      <DischargeSummary
        summary={summary}
        now={now}
        timeZone="UTC"
        printable
        actions={<button type="button">Share</button>}
      />,
    )
    await user.click(screen.getByRole('button', { name: 'Print' }))
    expect(print).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Share' })).toBeInTheDocument()
    vi.unstubAllGlobals()
  })

  it.each(variants)('has the %s look', (variant) => {
    const { container } = render(<DischargeSummary summary={summary} variant={variant} dense />)
    expect(container.firstChild).toHaveAttribute('data-variant', variant)
    expect(container.firstChild).toHaveAttribute('data-dense', 'true')
    expect(container.firstChild).toHaveClass(
      dischargeSummaryVariants({ variant, dense: true }).split(' ')[0]!,
    )
  })

  it('shows placeholders while loading', () => {
    render(<DischargeSummary summary={summary} loading />)
    const root = screen.getByLabelText('Loading discharge summary')
    expect(root).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })
})
