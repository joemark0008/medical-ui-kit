import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  VitalsEntryCompact,
  vitalsEntryCompactVariants,
  vitalsEntryFlag,
  type VitalsEntryCompactVariant,
} from './vitals-entry-compact'

// Fictional readings. userEvent runs with delay: null and long timeouts: typing into many
// inputs is slow under jsdom on a busy machine.
const now = new Date('2026-12-14T09:30:00')
const T = 15_000
const setup = () => userEvent.setup({ delay: null })

describe('VitalsEntryCompact', () => {
  it('is a form with every vital as a small labelled input, unit suffix and usual range', () => {
    render(<VitalsEntryCompact onSubmit={() => {}} now={now} />)
    const form = screen.getByRole('form', { name: 'Record vital signs' })
    expect(form).toHaveAttribute('data-slot', 'vitals-entry-compact')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByLabelText('Taken at')).toHaveValue('2026-12-14T09:30')
    const hr = within(form).getByLabelText('Heart rate (bpm)')
    expect(hr).toHaveAccessibleDescription('Usual 60–100')
    expect(within(form).getByText('bpm')).toBeInTheDocument()
    expect(within(form).getByLabelText('SpO₂ (%)')).toHaveAccessibleDescription('Usual ≥ 95')
    expect(within(form).getByLabelText('Pain score (/10)')).toBeInTheDocument()
    const bp = within(form).getByRole('group', { name: 'Blood pressure (mmHg)' })
    expect(within(bp).getByLabelText('Systolic')).toHaveAccessibleDescription('Usual 90–139')
    expect(within(bp).getByLabelText('Diastolic')).toHaveAccessibleDescription('Usual 60–89')
    expect(within(form).queryByLabelText(/Weight/)).not.toBeInTheDocument()
    expect(within(form).getAllByRole('button')).toHaveLength(1)
    expect(within(form).getByRole('button', { name: 'Save' })).toBeEnabled()
  })

  it('asks for the kinds given, with definition overrides, initial values and no note', () => {
    render(
      <VitalsEntryCompact
        onSubmit={() => {}}
        now={now}
        kinds={['weight', 'temperature']}
        definitions={{ temperature: { label: 'Temp', unit: '°F', range: { low: 97, high: 99 } } }}
        initial={{ weight: 68.5 }}
        withNote={false}
      />,
    )
    expect(screen.getByLabelText('Weight (kg)')).toHaveValue('68.5')
    expect(screen.getByLabelText('Temp (°F)')).toHaveAccessibleDescription('Usual 97.0–99.0')
    expect(screen.queryByLabelText(/Heart rate/)).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/Note/)).not.toBeInTheDocument()
  })

  it(
    'flags values outside the usual range in words inline without blocking the save',
    async () => {
      const user = setup()
      const onSubmit = vi.fn()
      render(<VitalsEntryCompact onSubmit={onSubmit} now={now} kinds={['heartRate', 'spo2']} />)
      const hr = screen.getByLabelText('Heart rate (bpm)')
      await user.type(hr, '95')
      expect(screen.queryByText('High')).not.toBeInTheDocument()
      await user.clear(hr)
      await user.type(hr, '110')
      expect(screen.getByText('High')).toBeInTheDocument()
      expect(hr).toHaveAccessibleDescription('High Usual 60–100')
      await user.type(screen.getByLabelText('SpO₂ (%)'), '88')
      expect(screen.getByText('Critical low')).toHaveAttribute('data-status', 'critical')
      expect(hr).not.toHaveAttribute('aria-invalid')
      await user.click(screen.getByRole('button', { name: 'Save' }))
      expect(onSubmit).toHaveBeenCalledWith(
        [
          { kind: 'heartRate', value: 110, takenAt: '2026-12-14T09:30' },
          { kind: 'spo2', value: 88, takenAt: '2026-12-14T09:30' },
        ],
        { takenAt: '2026-12-14T09:30', note: undefined },
      )
    },
    T,
  )

  it(
    'refuses an empty submission and moves focus to the first input',
    async () => {
      const user = setup()
      const onSubmit = vi.fn()
      render(<VitalsEntryCompact onSubmit={onSubmit} now={now} />)
      await user.click(screen.getByRole('button', { name: 'Save' }))
      expect(onSubmit).not.toHaveBeenCalled()
      expect(screen.getByRole('alert')).toHaveTextContent('Enter at least one value.')
      expect(screen.getByLabelText('Systolic')).toHaveFocus()
    },
    T,
  )

  it(
    'uses the base validation: numbers, bounds and blood-pressure order, focus on the first',
    async () => {
      const user = setup()
      const onSubmit = vi.fn()
      render(<VitalsEntryCompact onSubmit={onSubmit} now={now} />)
      await user.type(screen.getByLabelText('Heart rate (bpm)'), 'fast')
      await user.type(screen.getByLabelText('Temperature (°C)'), '98.6')
      await user.type(screen.getByLabelText('Systolic'), '110')
      await user.type(screen.getByLabelText('Diastolic'), '120')
      await user.click(screen.getByRole('button', { name: 'Save' }))
      expect(onSubmit).not.toHaveBeenCalled()
      expect(screen.getByLabelText('Diastolic')).toHaveFocus()
      expect(screen.getByText('Diastolic must be lower than systolic.')).toBeInTheDocument()
      expect(screen.getByText('Enter a number.')).toBeInTheDocument()
      expect(screen.getByText('Enter a value between 25 and 45.')).toBeInTheDocument()
      expect(screen.getByLabelText('Heart rate (bpm)')).toHaveAttribute('aria-invalid', 'true')
      await user.clear(screen.getByLabelText('Heart rate (bpm)'))
      expect(screen.getByLabelText('Heart rate (bpm)')).not.toHaveAttribute('aria-invalid')
    },
    T,
  )

  it(
    'submits the readings and note, then offers to record another',
    async () => {
      const user = setup()
      const onSubmit = vi.fn().mockResolvedValue(undefined)
      render(<VitalsEntryCompact onSubmit={onSubmit} now={now} />)
      await user.type(screen.getByLabelText('Systolic'), '118')
      await user.type(screen.getByLabelText('Diastolic'), '76')
      await user.type(screen.getByLabelText('Temperature (°C)'), '36,8')
      await user.type(screen.getByLabelText(/Note/), 'Sitting, left arm')
      await user.keyboard('{Enter}')
      expect(onSubmit).toHaveBeenCalledWith(
        [
          {
            kind: 'bloodPressure',
            value: { systolic: 118, diastolic: 76 },
            takenAt: '2026-12-14T09:30',
          },
          { kind: 'temperature', value: 36.8, takenAt: '2026-12-14T09:30' },
        ],
        { takenAt: '2026-12-14T09:30', note: 'Sitting, left arm' },
      )
      const sent = await screen.findByRole('status')
      expect(sent).toHaveTextContent('Vitals recorded.')
      await user.click(within(sent).getByRole('button', { name: 'Record another' }))
      expect(screen.getByLabelText('Systolic')).toHaveValue('')
    },
    T,
  )

  it(
    'disables Save while saving and reports a failure in words',
    async () => {
      const user = setup()
      let reject: (error: Error) => void = () => {}
      const onSubmit = vi.fn(() => new Promise<void>((_, r) => (reject = r)))
      render(<VitalsEntryCompact onSubmit={onSubmit} now={now} submitLabel="Save set" />)
      await user.type(screen.getByLabelText('Heart rate (bpm)'), '72')
      await user.click(screen.getByRole('button', { name: 'Save set' }))
      expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled()
      reject(new Error('network'))
      expect(await screen.findByRole('alert')).toHaveTextContent(
        'Something went wrong. The vitals were not saved.',
      )
      expect(screen.getByLabelText('Heart rate (bpm)')).toHaveValue('72')
    },
    T,
  )

  it('flags with the vitals-card words and forwards props', () => {
    expect(vitalsEntryFlag('150', { low: 60, high: 100, criticalHigh: 130 })).toEqual({
      status: 'critical',
      label: 'Critical high',
    })
    expect(vitalsEntryFlag('50', { low: 60, high: 100 })?.label).toBe('Low')
    expect(vitalsEntryFlag('70', { low: 60, high: 100 })).toBeNull()
    expect(vitalsEntryFlag('', { low: 60 })).toBeNull()
    render(
      <VitalsEntryCompact onSubmit={() => {}} now={now} id="bedside" className="custom" dense />,
    )
    const form = screen.getByRole('form')
    expect(form).toHaveAttribute('id', 'bedside')
    expect(form).toHaveAttribute('data-dense', 'true')
    expect(form).toHaveClass('custom', 'text-xs')
  })

  it.each<VitalsEntryCompactVariant>(['default', 'plain', 'muted'])(
    'shows the same fields in the %s look',
    (variant) => {
      render(<VitalsEntryCompact onSubmit={() => {}} now={now} variant={variant} />)
      const form = screen.getByRole('form', { name: 'Record vital signs' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).not.toHaveAttribute('data-dense')
      expect(form).toHaveClass(
        ...vitalsEntryCompactVariants({ variant }).split(' ').filter(Boolean),
      )
      expect(within(form).getByLabelText('Heart rate (bpm)')).toBeInTheDocument()
      expect(within(form).getByLabelText('Systolic')).toBeInTheDocument()
      expect(within(form).getByRole('button', { name: 'Save' })).toBeInTheDocument()
    },
  )
})
