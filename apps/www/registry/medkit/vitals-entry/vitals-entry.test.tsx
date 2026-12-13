import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import {
  VitalsEntryForm,
  localDateTime,
  readingsOf,
  validateVitalsEntry,
  vitalsEntryVariants,
} from './vitals-entry'

// Fictional readings.
const now = new Date('2026-12-14T09:30:00')

describe('VitalsEntryForm', () => {
  it('is a form labelled by its title with one input per vital and its usual range', () => {
    render(<VitalsEntryForm onSubmit={() => {}} now={now} />)
    const form = screen.getByRole('form', { name: 'Record vital signs' })
    expect(form).toHaveAttribute('data-slot', 'vitals-entry')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByLabelText('Taken at')).toHaveValue('2026-12-14T09:30')
    expect(within(form).getByLabelText('Heart rate (bpm)')).toBeInTheDocument()
    expect(within(form).getByLabelText('Respiratory rate (/min)')).toBeInTheDocument()
    expect(within(form).getByLabelText('Temperature (°C)')).toBeInTheDocument()
    expect(within(form).getByLabelText('SpO₂ (%)')).toBeInTheDocument()
    expect(within(form).getByLabelText('Pain score (/10)')).toBeInTheDocument()
    const bp = within(form).getByRole('group', { name: 'Blood pressure (mmHg)' })
    expect(within(bp).getByLabelText('Systolic')).toBeInTheDocument()
    expect(within(bp).getByLabelText('Diastolic')).toBeInTheDocument()
    expect(within(bp).getByText('Usual 90–139/60–89')).toBeInTheDocument()
    expect(within(form).getByText('Usual 60–100')).toBeInTheDocument()
    expect(within(form).getByText('Usual ≥ 95')).toBeInTheDocument()
    expect(within(form).queryByLabelText(/Weight/)).not.toBeInTheDocument()
    expect(within(form).getByRole('button', { name: 'Record vitals' })).toBeEnabled()
  })

  it('asks for the kinds given, with definition overrides and initial values', () => {
    render(
      <VitalsEntryForm
        onSubmit={() => {}}
        now={now}
        kinds={['weight', 'temperature']}
        definitions={{ temperature: { label: 'Temp', unit: '°F', range: { low: 97, high: 99 } } }}
        initial={{ weight: 68.5 }}
        withNote={false}
      />,
    )
    expect(screen.getByLabelText('Weight (kg)')).toHaveValue('68.5')
    expect(screen.getByLabelText('Temp (°F)')).toBeInTheDocument()
    expect(screen.getByText('Usual 97.0–99.0')).toBeInTheDocument()
    expect(screen.queryByLabelText(/Heart rate/)).not.toBeInTheDocument()
    expect(screen.queryByLabelText(/Note/)).not.toBeInTheDocument()
  })

  it('refuses an empty submission and moves focus to the first input', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} />)
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByRole('alert')).toHaveTextContent('Enter at least one value.')
    expect(screen.getByLabelText('Systolic')).toHaveFocus()
  })

  it('requires every vital when requireAll is set', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(
      <VitalsEntryForm onSubmit={onSubmit} now={now} kinds={['heartRate', 'spo2']} requireAll />,
    )
    await user.type(screen.getByLabelText('SpO₂ (%)'), '97')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Heart rate (bpm)')).toHaveFocus()
    expect(screen.getByLabelText('Heart rate (bpm)')).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByText('Enter a value.')).toBeInTheDocument()
  })

  it('rejects text, values beyond the input bounds and a diastolic at or above the systolic', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} />)
    await user.type(screen.getByLabelText('Heart rate (bpm)'), 'fast')
    await user.type(screen.getByLabelText('Temperature (°C)'), '98.6')
    await user.type(screen.getByLabelText('Systolic'), '110')
    await user.type(screen.getByLabelText('Diastolic'), '120')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Diastolic')).toHaveFocus()
    expect(screen.getByText('Diastolic must be lower than systolic.')).toBeInTheDocument()
    expect(screen.getByText('Enter a number.')).toBeInTheDocument()
    expect(screen.getByText('Enter a value between 25 and 45.')).toBeInTheDocument()
    expect(screen.getByLabelText('Heart rate (bpm)')).toHaveAttribute('aria-invalid', 'true')
    await user.clear(screen.getByLabelText('Heart rate (bpm)'))
    expect(screen.getByLabelText('Heart rate (bpm)')).not.toHaveAttribute('aria-invalid')
    expect(screen.queryByText('Enter a number.')).not.toBeInTheDocument()
  })

  it('asks for both halves of a blood pressure', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} />)
    await user.type(screen.getByLabelText('Systolic'), '120')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Diastolic')).toHaveFocus()
    expect(screen.getByText('Enter both systolic and diastolic.')).toBeInTheDocument()
  })

  it('warns in words about a value outside the usual range without blocking it', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} kinds={['heartRate']} />)
    const input = screen.getByLabelText('Heart rate (bpm)')
    await user.type(input, '95')
    expect(screen.queryByText(/Outside the usual range/)).not.toBeInTheDocument()
    await user.clear(input)
    await user.type(input, '150')
    const warning = screen.getByText('Outside the usual range; check and confirm.')
    expect(warning).toBeInTheDocument()
    expect(input).toHaveAccessibleDescription('Outside the usual range; check and confirm.')
    expect(input).not.toHaveAttribute('aria-invalid')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(onSubmit).toHaveBeenCalledWith(
      [{ kind: 'heartRate', value: 150, takenAt: '2026-12-14T09:30' }],
      {
        takenAt: '2026-12-14T09:30',
        note: undefined,
      },
    )
  })

  it('submits the readings entered, then offers to record another', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} />)
    await user.type(screen.getByLabelText('Systolic'), '118')
    await user.type(screen.getByLabelText('Diastolic'), '76')
    await user.type(screen.getByLabelText('Temperature (°C)'), '36,8')
    await user.type(screen.getByLabelText('Pain score (/10)'), '2')
    await user.type(screen.getByLabelText(/Note/), 'Sitting, left arm')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(onSubmit).toHaveBeenCalledWith(
      [
        {
          kind: 'bloodPressure',
          value: { systolic: 118, diastolic: 76 },
          takenAt: '2026-12-14T09:30',
        },
        { kind: 'temperature', value: 36.8, takenAt: '2026-12-14T09:30' },
        { kind: 'painScore', value: 2, takenAt: '2026-12-14T09:30' },
      ],
      { takenAt: '2026-12-14T09:30', note: 'Sitting, left arm' },
    )
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Vitals recorded.')
    await user.click(within(sent).getByRole('button', { name: 'Record another' }))
    expect(screen.getByRole('form', { name: 'Record vital signs' })).toBeInTheDocument()
    expect(screen.getByLabelText('Systolic')).toHaveValue('')
  })

  it('disables the button while saving', async () => {
    const user = userEvent.setup()
    let resolve: () => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} />)
    await user.type(screen.getByLabelText('Heart rate (bpm)'), '72')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    const saving = screen.getByRole('button', { name: 'Saving…' })
    expect(saving).toBeDisabled()
    resolve()
    expect(await screen.findByRole('status')).toBeInTheDocument()
  })

  it('reports a failed save in words and keeps the entries', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockRejectedValue(new Error('network'))
    render(<VitalsEntryForm onSubmit={onSubmit} now={now} />)
    await user.type(screen.getByLabelText('Heart rate (bpm)'), '72')
    await user.click(screen.getByRole('button', { name: 'Record vitals' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. The vitals were not saved.',
    )
    expect(screen.getByLabelText('Heart rate (bpm)')).toHaveValue('72')
    expect(screen.getByRole('button', { name: 'Record vitals' })).toBeEnabled()
  })

  it('offers the looks from vitalsEntryVariants and a dense mode', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = render(<VitalsEntryForm onSubmit={() => {}} variant={variant} />)
      const form = screen.getByRole('form', { name: 'Record vital signs' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveClass(...vitalsEntryVariants({ variant }).split(' '))
      unmount()
    }
    render(<VitalsEntryForm onSubmit={() => {}} dense />)
    expect(screen.getByRole('form', { name: 'Record vital signs' })).toHaveAttribute(
      'data-dense',
      'true',
    )
  })
})

describe('validateVitalsEntry and readingsOf', () => {
  it('returns one message per problem', () => {
    expect(
      validateVitalsEntry(
        {
          takenAt: '',
          note: '',
          'bloodPressure.systolic': '80',
          'bloodPressure.diastolic': '90',
          heartRate: 'x',
          spo2: '101',
        },
        { kinds: ['bloodPressure', 'heartRate', 'spo2'] },
      ),
    ).toEqual({
      takenAt: 'Enter when the vitals were taken.',
      'bloodPressure.diastolic': 'Diastolic must be lower than systolic.',
      heartRate: 'Enter a number.',
      spo2: 'Enter a value between 0 and 100.',
    })
    expect(
      validateVitalsEntry(
        { takenAt: '2026-12-14T09:30', note: '', heartRate: '' },
        { kinds: ['heartRate'] },
      ),
    ).toEqual({ form: 'Enter at least one value.' })
    expect(
      validateVitalsEntry(
        { takenAt: '2026-12-14T09:30', note: '', heartRate: '70' },
        { kinds: ['heartRate'] },
      ),
    ).toEqual({})
  })

  it('turns the text into readings and leaves empty fields out', () => {
    expect(
      readingsOf(
        {
          takenAt: '2026-12-14T09:30',
          note: '',
          'bloodPressure.systolic': '120',
          'bloodPressure.diastolic': '80',
          heartRate: '',
          spo2: ' 97 ',
        },
        ['bloodPressure', 'heartRate', 'spo2'],
        '2026-12-14T09:30',
      ),
    ).toEqual([
      {
        kind: 'bloodPressure',
        value: { systolic: 120, diastolic: 80 },
        takenAt: '2026-12-14T09:30',
      },
      { kind: 'spo2', value: 97, takenAt: '2026-12-14T09:30' },
    ])
    expect(localDateTime(new Date('2026-01-05T07:08:00'))).toBe('2026-01-05T07:08')
  })
})
