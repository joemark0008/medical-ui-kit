import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { ConsentStatement } from '@/lib/medkit'
import { ConsentForm, consentFormVariants, validateConsentForm } from './consent-form'

// Fictional procedure and statements.
const statements: ConsentStatement[] = [
  { id: 'explained', text: 'The procedure, its benefits and risks have been explained to me.' },
  { id: 'questions', text: 'I have had the chance to ask questions.' },
  { id: 'photos', text: 'Photographs may be used for teaching.', required: false },
]
const now = new Date('2026-12-14T09:00:00')

function renderForm(props: Partial<React.ComponentProps<typeof ConsentForm>> = {}) {
  return render(
    <ConsentForm
      title="Consent to procedure"
      procedure="Removal of a skin lesion"
      clinician="Dr. Ana Reyes"
      description="This consent covers the procedure named above and the local anaesthetic used for it."
      statements={statements}
      now={now}
      onSubmit={() => {}}
      {...props}
    />,
  )
}

describe('ConsentForm', () => {
  it('is a form labelled by its title with the procedure, statements, decision and signature', () => {
    renderForm()
    const form = screen.getByRole('form', { name: 'Consent to procedure' })
    expect(form).toHaveAttribute('data-slot', 'consent-form')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByText('Removal of a skin lesion')).toBeInTheDocument()
    expect(within(form).getByText('Dr. Ana Reyes')).toBeInTheDocument()
    expect(within(form).getByText(/This consent covers the procedure/)).toBeInTheDocument()
    for (const statement of statements) {
      expect(within(form).getByRole('checkbox', { name: statement.text })).not.toBeChecked()
    }
    expect(within(form).getByRole('radio', { name: 'I consent' })).toBeChecked()
    expect(within(form).getByRole('radio', { name: 'I decline' })).not.toBeChecked()
    expect(within(form).getByLabelText('Full name')).toHaveAccessibleDescription(
      'Type your full name as your signature.',
    )
    expect(within(form).getByLabelText('Date')).toHaveValue('2026-12-14')
    expect(within(form).queryByLabelText(/Witness/)).not.toBeInTheDocument()
    expect(within(form).queryByLabelText(/Interpreter/)).not.toBeInTheDocument()
    expect(within(form).getByRole('button', { name: 'Sign and submit' })).toBeEnabled()
  })

  it('can hide the decline choice and ask for a witness and an interpreter', () => {
    renderForm({ allowDecline: false, showWitness: true, showInterpreter: true })
    expect(screen.queryByRole('radio', { name: 'I decline' })).not.toBeInTheDocument()
    expect(screen.getByLabelText(/Witness/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Interpreter/)).toBeInTheDocument()
  })

  it('requires the required statements and a signature to consent, focusing the first problem', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()
    renderForm({ onSubmit })
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(onSubmit).not.toHaveBeenCalled()
    const first = screen.getByRole('checkbox', { name: statements[0].text })
    expect(first).toHaveFocus()
    expect(first).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('checkbox', { name: statements[2].text })).not.toHaveAttribute(
      'aria-invalid',
    )
    expect(screen.getAllByText('Please acknowledge this statement to consent.')).toHaveLength(2)
    expect(screen.getByText('Type your full name to sign.')).toBeInTheDocument()
    await user.click(first)
    expect(first).not.toHaveAttribute('aria-invalid')
    expect(screen.getAllByText('Please acknowledge this statement to consent.')).toHaveLength(1)
  })

  it('submits the consent with the acknowledged statements and offers to start again', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderForm({ onSubmit, showWitness: true })
    await user.click(screen.getByRole('checkbox', { name: statements[0].text }))
    await user.click(screen.getByRole('checkbox', { name: statements[1].text }))
    await user.type(screen.getByLabelText('Full name'), ' Maria Clara Santos ')
    await user.type(screen.getByLabelText(/Witness/), 'Nurse Lopez')
    await user.type(screen.getByLabelText(/Note/), 'Read aloud')
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(onSubmit).toHaveBeenCalledWith({
      decision: 'consent',
      acknowledged: ['explained', 'questions'],
      signatureName: 'Maria Clara Santos',
      signerRelationship: undefined,
      interpreterName: undefined,
      witnessName: 'Nurse Lopez',
      signedAt: '2026-12-14',
      note: 'Read aloud',
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Thank you. Your consent was recorded.')
    expect(sent).toHaveAttribute('data-decision', 'consent')
    await user.click(within(sent).getByRole('button', { name: 'Start again' }))
    expect(screen.getByRole('form', { name: 'Consent to procedure' })).toBeInTheDocument()
    expect(screen.getByLabelText('Full name')).toHaveValue('')
    expect(screen.getByRole('checkbox', { name: statements[0].text })).not.toBeChecked()
  }, 10000)

  it('records a decline without the statements, with its own button and message', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderForm({ onSubmit })
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(screen.getAllByText('Please acknowledge this statement to consent.')).toHaveLength(2)
    await user.click(screen.getByRole('radio', { name: 'I decline' }))
    expect(
      screen.queryByText('Please acknowledge this statement to consent.'),
    ).not.toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: statements[0].text })).not.toBeRequired()
    await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
    await user.type(screen.getByLabelText(/Signing on behalf/), 'Parent')
    await user.click(screen.getByRole('button', { name: 'Record decision' }))
    expect(onSubmit).toHaveBeenCalledWith({
      decision: 'decline',
      acknowledged: [],
      signatureName: 'Maria Clara Santos',
      signerRelationship: 'Parent',
      interpreterName: undefined,
      witnessName: undefined,
      signedAt: '2026-12-14',
      note: undefined,
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Your decision not to consent was recorded.')
    expect(sent).toHaveAttribute('data-decision', 'decline')
  })

  it('disables the button while saving', async () => {
    const user = userEvent.setup()
    let resolve: () => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((r) => (resolve = r)))
    renderForm({ onSubmit, statements: [] })
    await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    const saving = screen.getByRole('button', { name: 'Saving…' })
    expect(saving).toBeDisabled()
    resolve()
    expect(await screen.findByRole('status')).toBeInTheDocument()
  })

  it('reports a failed save in words and keeps the entries', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn().mockRejectedValue(new Error('network'))
    renderForm({ onSubmit, statements: [] })
    await user.type(screen.getByLabelText('Full name'), 'Maria Clara Santos')
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong. The form was not saved; please tell a member of staff.',
    )
    expect(screen.getByLabelText('Full name')).toHaveValue('Maria Clara Santos')
    expect(screen.getByRole('button', { name: 'Sign and submit' })).toBeEnabled()
  })

  it('takes initial values and a custom submit label', () => {
    renderForm({
      initial: {
        signatureName: 'Jose Santos',
        signerRelationship: 'Parent',
        acknowledged: ['photos'],
      },
      submitLabel: 'Confirm',
    })
    expect(screen.getByLabelText('Full name')).toHaveValue('Jose Santos')
    expect(screen.getByLabelText(/Signing on behalf/)).toHaveValue('Parent')
    expect(screen.getByRole('checkbox', { name: statements[2].text })).toBeChecked()
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
  })

  it('offers the looks from consentFormVariants and a dense mode', () => {
    for (const variant of ['default', 'plain', 'outline'] as const) {
      const { unmount } = renderForm({ variant })
      const form = screen.getByRole('form', { name: 'Consent to procedure' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveClass(...consentFormVariants({ variant }).split(' '))
      unmount()
    }
    renderForm({ dense: true })
    expect(screen.getByRole('form', { name: 'Consent to procedure' })).toHaveAttribute(
      'data-dense',
      'true',
    )
  })
})

describe('validateConsentForm', () => {
  const base = {
    decision: 'consent' as const,
    acknowledged: [] as string[],
    signatureName: '',
    signerRelationship: '',
    interpreterName: '',
    witnessName: '',
    signedAt: '',
    note: '',
  }

  it('returns one message per problem and skips statements when declining', () => {
    expect(validateConsentForm(base, statements)).toEqual({
      'statement.explained': 'Please acknowledge this statement to consent.',
      'statement.questions': 'Please acknowledge this statement to consent.',
      signatureName: 'Type your full name to sign.',
      signedAt: 'Enter the date.',
    })
    expect(
      validateConsentForm(
        { ...base, decision: 'decline', signatureName: 'A', signedAt: '2026-12-14' },
        statements,
      ),
    ).toEqual({})
    expect(
      validateConsentForm(
        {
          ...base,
          acknowledged: ['explained', 'questions'],
          signatureName: 'A',
          signedAt: '2026-12-14',
        },
        statements,
      ),
    ).toEqual({})
  })
})
