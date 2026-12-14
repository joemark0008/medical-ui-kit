import { useState } from 'react'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { matchPatients, type Patient } from '@/lib/medkit'
import { PatientSearchDialog, patientSearchDialogVariants } from './patient-search-dialog'

// cmdk measures its list and scrolls the active row into view; jsdom has neither.
beforeAll(() => {
  class ResizeObserverStub {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('ResizeObserver', ResizeObserverStub)
  Element.prototype.scrollIntoView = vi.fn()
})

const now = new Date('2026-12-12T00:00:00Z')

// Fictional patients.
const maria: Patient = {
  id: 'p1',
  name: 'Maria Clara Santos',
  mrn: 'MRN-00042',
  dateOfBirth: '1990-04-12',
  sex: 'female',
  status: 'active',
}
const andres: Patient = {
  id: 'p2',
  name: 'Andres Bonifacio',
  mrn: 'MRN-00007',
  dateOfBirth: '1975-11-30',
  sex: 'male',
  status: 'admitted',
}
const directory = [maria, andres]

const variants = ['default', 'secondary', 'ghost'] as const

// The trigger is aria-hidden while the modal is open, so look past that.
const trigger = () =>
  screen.getByRole('button', { name: /search patients|selected patient/i, hidden: true })

/** A consumer that owns the query and computes the results, like the docs demo. */
function Harness({
  onSelect,
  ...props
}: Partial<React.ComponentProps<typeof PatientSearchDialog>>) {
  const [query, setQuery] = useState('')
  return (
    <PatientSearchDialog
      query={query}
      onQueryChange={setQuery}
      results={matchPatients(directory, query)}
      onSelect={onSelect}
      now={now}
      {...props}
    />
  )
}

describe('PatientSearchDialog', () => {
  it('renders a closed trigger with the label and the shortcut hint', () => {
    render(<PatientSearchDialog results={[]} />)
    const button = trigger()
    expect(button).toHaveAttribute('data-slot', 'patient-search-dialog')
    expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(button).toHaveAttribute('aria-keyshortcuts', 'Control+K')
    expect(within(button).getByText('Ctrl')).toBeInTheDocument()
    expect(within(button).getByText('K')).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('drops the hint and the shortcut when shortcut is false', async () => {
    const user = userEvent.setup()
    render(<PatientSearchDialog results={[]} shortcut={false} />)
    expect(trigger()).not.toHaveAttribute('aria-keyshortcuts')
    expect(screen.queryByText('Ctrl')).not.toBeInTheDocument()
    await user.keyboard('{Control>}k{/Control}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens on click with a titled dialog and the search input focused', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await user.click(trigger())
    const dialog = screen.getByRole('dialog', { name: 'Search patients' })
    const input = within(dialog).getByRole('combobox', { name: 'Search patients' })
    expect(input).toHaveAttribute('placeholder', 'Search by name or MRN')
    await waitFor(() => expect(input).toHaveFocus())
  })

  it('opens and closes with Ctrl K and Meta K', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await user.keyboard('{Control>}k{/Control}')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await user.keyboard('{Meta>}k{/Meta}')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('shows recent patients on an empty query', async () => {
    const user = userEvent.setup()
    render(<Harness recent={[andres]} />)
    await user.click(trigger())
    const group = screen.getByRole('group', { name: 'Recent' })
    expect(within(group).getByRole('option')).toHaveTextContent('Andres Bonifacio')
  })

  it('renders the consumer results with name, MRN, sex and age and status in words', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    await user.click(trigger())
    await user.type(screen.getByRole('combobox'), 'maria')
    const rows = screen.getAllByRole('option')
    expect(rows).toHaveLength(1)
    expect(rows[0]).toHaveTextContent('MRN MRN-00042')
    expect(within(rows[0]!).getByText('Female · 36 y')).toBeInTheDocument()
    expect(within(rows[0]!).getByText('Active')).toBeInTheDocument()
  })

  it('shows the loading and empty states of the base', async () => {
    const { rerender } = render(<PatientSearchDialog results={[]} query="zz" defaultOpen loading />)
    expect(screen.getByRole('status')).toHaveTextContent('Searching')
    rerender(<PatientSearchDialog results={[]} query="zz" defaultOpen />)
    expect(screen.getByText('No patients match')).toBeInTheDocument()
  })

  it('picks with the keyboard, closes, names the patient and returns focus to the trigger', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    const onOpenChange = vi.fn()
    render(<Harness onSelect={onSelect} onOpenChange={onOpenChange} />)
    await user.click(trigger())
    await user.type(screen.getByRole('combobox'), 'andres')
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenCalledWith(andres)
    expect(onOpenChange).toHaveBeenLastCalledWith(false)
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    const button = screen.getByRole('button', {
      name: /Selected patient: Andres Bonifacio, MRN MRN-00007/,
    })
    await waitFor(() => expect(button).toHaveFocus())
  })

  it('follows a controlled open state and selected patient', async () => {
    const user = userEvent.setup()
    const onOpenChange = vi.fn()
    const { rerender } = render(
      <PatientSearchDialog
        results={[]}
        open={false}
        onOpenChange={onOpenChange}
        selected={maria}
      />,
    )
    expect(trigger()).toHaveTextContent('Maria Clara Santos')
    await user.click(trigger())
    expect(onOpenChange).toHaveBeenCalledWith(true)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    rerender(<PatientSearchDialog results={[]} open onOpenChange={onOpenChange} selected={null} />)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(trigger()).toHaveTextContent('Search patients')
  })

  it('forwards props and merges the class name on the trigger', () => {
    render(<PatientSearchDialog results={[]} className="extra" data-testid="t" dense />)
    const button = screen.getByTestId('t')
    expect(button).toHaveClass('extra', 'max-w-sm')
    expect(button).toHaveAttribute('data-dense', 'true')
    expect(button).toHaveAttribute('data-size', 'sm')
  })

  it.each(variants)('%s look keeps the same trigger and dialog content', async (variant) => {
    const user = userEvent.setup()
    render(<Harness variant={variant} recent={[maria]} />)
    const button = trigger()
    expect(button).toHaveAttribute('data-variant', variant)
    expect(button.className).toContain(patientSearchDialogVariants({ variant }).split(' ').at(-1)!)
    await user.click(button)
    expect(screen.getByRole('option')).toHaveTextContent('Maria Clara Santos')
    expect(within(screen.getByRole('option')).getByText('Active')).toBeInTheDocument()
  })
})
