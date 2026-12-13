import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { PatientCardPatient } from '@/components/patient-card'
import { PatientCardWristband, patientCardWristbandVariants } from './patient-card-wristband'

const now = new Date('2026-12-13T00:00:00Z')

// Fictional patients.
const maria: PatientCardPatient = {
  id: 'p1',
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  allergies: ['Penicillin', 'Latex', 'Peanuts', 'Shellfish'],
  codeStatus: 'dnr',
  precautions: ['airborne'],
  alerts: ['Falls risk'],
}
const andres: PatientCardPatient = {
  id: 'p2',
  name: 'Andres Bonifacio',
  mrn: 'MRN-00007',
  dateOfBirth: '1975-11-30',
  sex: 'male',
  allergies: [],
  codeStatus: 'full',
  alerts: ['Interpreter needed'],
}

describe('PatientCardWristband', () => {
  it('shows the identity on one band: name, MRN, date of birth with age, sex', () => {
    render(<PatientCardWristband patient={maria} now={now} />)
    const band = screen.getByRole('region', { name: 'Maria Clara Santos' })
    expect(within(band).getByRole('heading', { name: 'Maria Clara Santos' })).toBeInTheDocument()
    expect(within(band).getByText('MRN-00042')).toBeInTheDocument()
    expect(within(band).getByText(/12 Apr 1990/)).toBeInTheDocument()
    expect(within(band).getByText('(36 y)')).toBeInTheDocument()
    expect(within(band).getByText('Female')).toBeInTheDocument()
  })

  it('shows safety flags as segments in order, each with its kind and value in words', () => {
    render(<PatientCardWristband patient={maria} now={now} />)
    const list = screen.getByRole('list', { name: 'Safety flags' })
    const items = within(list).getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual([
      'Code: DNR',
      'Allergy: Penicillin, Latex, Peanuts +1',
      'Isolation: Airborne',
      'Alert: Falls risk',
    ])
    expect(items[0]).toHaveAttribute('data-tone', 'critical')
    expect(items[1]).toHaveAttribute('data-tone', 'abnormal')
    expect(items[1]).toHaveAttribute('title', 'Penicillin, Latex, Peanuts, Shellfish')
  })

  it('puts full code and no known allergies on the identity line, not in segments', () => {
    render(<PatientCardWristband patient={andres} now={now} />)
    expect(screen.getByText('Full code')).toBeInTheDocument()
    expect(screen.getByText('No known allergies')).toBeInTheDocument()
    const items = within(screen.getByRole('list', { name: 'Safety flags' })).getAllByRole(
      'listitem',
    )
    expect(items.map((li) => li.textContent)).toEqual(['Alert: Interpreter needed'])
  })

  it('has no segment list without flags and limits allergies with maxAllergies', () => {
    const { rerender } = render(
      <PatientCardWristband patient={{ ...andres, alerts: [] }} now={now} />,
    )
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    rerender(<PatientCardWristband patient={maria} now={now} maxAllergies={1} />)
    expect(screen.getByText('Penicillin +3')).toBeInTheDocument()
  })

  it('shows a malformed date of birth as recorded, without an age', () => {
    render(<PatientCardWristband patient={{ ...maria, dateOfBirth: 'unknown' }} now={now} />)
    expect(screen.getByText('unknown')).toBeInTheDocument()
    expect(screen.queryByText(/\(\d+ y\)/)).not.toBeInTheDocument()
  })

  it('renders your barcode and actions; actions never select the band', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onPrint = vi.fn()
    render(
      <PatientCardWristband
        patient={maria}
        now={now}
        onSelect={onSelect}
        barcode={<span>BARCODE</span>}
        actions={
          <button type="button" onClick={onPrint}>
            Print
          </button>
        }
      />,
    )
    expect(screen.getByText('BARCODE')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Print' }))
    expect(onPrint).toHaveBeenCalled()
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('selects with the mouse and the keyboard when onSelect is given', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<PatientCardWristband patient={maria} now={now} onSelect={onSelect} />)
    const band = screen.getByRole('button', { name: 'Maria Clara Santos' })
    await user.click(band)
    band.focus()
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenCalledTimes(3)
    expect(onSelect).toHaveBeenLastCalledWith(maria)
  })

  it('shows placeholders while loading', () => {
    render(<PatientCardWristband patient={maria} loading />)
    const band = screen.getByRole('region', { name: 'Loading patient' })
    expect(band).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByText('Maria Clara Santos')).not.toBeInTheDocument()
  })

  it.each([
    ['default', false],
    ['plain', false],
    ['default', true],
    ['plain', true],
  ] as const)('variant %s dense %s keeps the same content', (variant, dense) => {
    render(
      <PatientCardWristband
        patient={maria}
        now={now}
        variant={variant}
        dense={dense}
        className="extra"
      />,
    )
    const band = screen.getByRole('region', { name: 'Maria Clara Santos' })
    expect(band).toHaveAttribute('data-variant', variant)
    expect(band).toHaveClass('extra')
    if (dense) expect(band).toHaveAttribute('data-dense', 'true')
    else expect(band).not.toHaveAttribute('data-dense')
    expect(within(band).getAllByRole('listitem')).toHaveLength(4)
    expect(within(band).getByText('MRN-00042')).toBeInTheDocument()
  })

  it('exports the variant classes', () => {
    expect(patientCardWristbandVariants({ variant: 'default' })).toContain('border')
  })
})
