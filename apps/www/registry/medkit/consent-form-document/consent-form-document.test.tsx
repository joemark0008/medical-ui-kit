import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { ConsentStatement } from '@/lib/medkit'
import { ConsentFormDocument, consentFormDocumentVariants } from './consent-form-document'

// Fictional procedure and statements.
const statements: ConsentStatement[] = [
  { id: 'explained', text: 'The procedure, its benefits and risks have been explained to me.' },
  { id: 'questions', text: 'I have had the chance to ask questions.' },
  { id: 'photos', text: 'Photographs may be used for teaching.', required: false },
]
const now = new Date('2026-12-14T09:00:00')

function renderDoc(props: Partial<React.ComponentProps<typeof ConsentFormDocument>> = {}) {
  return render(
    <ConsentFormDocument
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

const ack = (n: number) => screen.getByRole('checkbox', { name: `I acknowledge paragraph ${n}` })

describe('ConsentFormDocument', () => {
  it('reads as a document: title, facts, body, numbered statements, signature block', () => {
    renderDoc()
    const form = screen.getByRole('form', { name: 'Consent to procedure' })
    expect(form).toHaveAttribute('data-slot', 'consent-form-document')
    expect(form).toHaveAttribute('novalidate')
    expect(within(form).getByRole('heading', { level: 2 })).toHaveTextContent(
      'Consent to procedure',
    )
    expect(within(form).getByText('Removal of a skin lesion')).toBeInTheDocument()
    expect(within(form).getByText('Dr. Ana Reyes')).toBeInTheDocument()
    expect(within(form).getByText(/This consent covers the procedure/)).toBeInTheDocument()
    const items = within(within(form).getByRole('list')).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent(`1.${statements[0].text}`)
    expect(items[2]).toHaveTextContent('(Optional)')
    expect(within(form).getByRole('heading', { name: 'Signature' })).toBeInTheDocument()
    expect(within(form).getByLabelText('Date')).toHaveValue('2026-12-14')
    expect(within(form).getByRole('radio', { name: 'I consent' })).toBeChecked()
    expect(within(form).queryByLabelText(/Witness/)).not.toBeInTheDocument()
    expect(within(form).queryByRole('button', { name: 'Print' })).not.toBeInTheDocument()
  })

  it('labels each acknowledgement box by its paragraph and describes it with the statement', () => {
    renderDoc()
    expect(ack(1)).toHaveAccessibleDescription(statements[0].text)
    expect(ack(1)).not.toBeChecked()
    expect(ack(1)).toBeRequired()
    expect(ack(3)).not.toBeRequired()
    expect(screen.getByLabelText(/Full name/)).toHaveAccessibleDescription(
      'Type your full name as your signature.',
    )
  })

  it('requires the statements and signature to consent and focuses the first problem', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn()
    renderDoc({ onSubmit })
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(onSubmit).not.toHaveBeenCalled()
    expect(ack(1)).toHaveFocus()
    expect(ack(1)).toHaveAttribute('aria-invalid', 'true')
    expect(ack(3)).not.toHaveAttribute('aria-invalid')
    expect(screen.getAllByText('Please acknowledge this statement to consent.')).toHaveLength(2)
    expect(screen.getByText('Type your full name to sign.')).toBeInTheDocument()
    await user.keyboard(' ')
    expect(ack(1)).toBeChecked()
    expect(screen.getAllByText('Please acknowledge this statement to consent.')).toHaveLength(1)
  }, 15000)

  it('submits the same record as the base form and offers to start again', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderDoc({ onSubmit, showWitness: true })
    await user.click(ack(1))
    await user.click(ack(2))
    await user.type(screen.getByLabelText(/Full name/), ' Maria Clara Santos ')
    await user.type(screen.getByLabelText(/Witness/), 'Nurse Lopez')
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(onSubmit).toHaveBeenCalledWith({
      decision: 'consent',
      acknowledged: ['explained', 'questions'],
      signatureName: 'Maria Clara Santos',
      signerRelationship: undefined,
      interpreterName: undefined,
      witnessName: 'Nurse Lopez',
      signedAt: '2026-12-14',
      note: undefined,
    })
    const sent = await screen.findByRole('status')
    expect(sent).toHaveTextContent('Thank you. Your consent was recorded.')
    await user.click(within(sent).getByRole('button', { name: 'Start again' }))
    expect(screen.getByLabelText(/Full name/)).toHaveValue('')
  }, 15000)

  it('records a decline without the statements', async () => {
    const user = userEvent.setup({ delay: null })
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderDoc({ onSubmit, showInterpreter: true })
    await user.click(screen.getByRole('radio', { name: 'I decline' }))
    expect(ack(1)).not.toBeRequired()
    await user.type(screen.getByLabelText(/Full name/), 'Maria Clara Santos')
    await user.type(screen.getByLabelText(/Interpreter/), 'Luz Ramos')
    await user.click(screen.getByRole('button', { name: 'Record decision' }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        decision: 'decline',
        acknowledged: [],
        interpreterName: 'Luz Ramos',
      }),
    )
    expect(await screen.findByRole('status')).toHaveTextContent(
      'Your decision not to consent was recorded.',
    )
  }, 15000)

  it('disables the button while saving and reports a failure in words', async () => {
    const user = userEvent.setup({ delay: null })
    let reject: (e: Error) => void = () => {}
    const onSubmit = vi.fn(() => new Promise<void>((_, r) => (reject = r)))
    renderDoc({ onSubmit, statements: [] })
    await user.type(screen.getByLabelText(/Full name/), 'Maria Clara Santos')
    await user.click(screen.getByRole('button', { name: 'Sign and submit' }))
    expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled()
    reject(new Error('network'))
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong.')
    expect(screen.getByLabelText(/Full name/)).toHaveValue('Maria Clara Santos')
  }, 15000)

  it('adds a Print button that calls window.print', async () => {
    const user = userEvent.setup({ delay: null })
    const print = vi.spyOn(window, 'print').mockImplementation(() => {})
    renderDoc({ printable: true })
    await user.click(screen.getByRole('button', { name: 'Print' }))
    expect(print).toHaveBeenCalledOnce()
    print.mockRestore()
  })

  it('takes initial values, a custom submit label and forwards props', () => {
    renderDoc({
      initial: { signatureName: 'Jose Santos', acknowledged: ['photos'] },
      submitLabel: 'Confirm',
      allowDecline: false,
      id: 'consent-doc',
      className: 'max-w-2xl',
    })
    const form = screen.getByRole('form', { name: 'Consent to procedure' })
    expect(form).toHaveAttribute('id', 'consent-doc')
    expect(form).toHaveClass('max-w-2xl')
    expect(screen.getByLabelText(/Full name/)).toHaveValue('Jose Santos')
    expect(ack(3)).toBeChecked()
    expect(screen.queryByRole('radio')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeInTheDocument()
  })

  it.each(['default', 'outline', 'plain'] as const)(
    'renders the %s look with the same content',
    (variant) => {
      renderDoc({ variant, dense: true })
      const form = screen.getByRole('form', { name: 'Consent to procedure' })
      expect(form).toHaveAttribute('data-variant', variant)
      expect(form).toHaveAttribute('data-dense', 'true')
      expect(form).toHaveClass(...consentFormDocumentVariants({ variant, dense: true }).split(' '))
      expect(screen.getAllByRole('checkbox')).toHaveLength(3)
      expect(screen.getByText('Removal of a skin lesion')).toBeInTheDocument()
    },
  )
})
