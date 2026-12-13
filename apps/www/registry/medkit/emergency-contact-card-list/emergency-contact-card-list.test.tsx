import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { EmergencyContact } from '@/lib/medkit'
import {
  EmergencyContactCardList,
  emergencyContactCardListVariants,
} from './emergency-contact-card-list'

// Fictional contacts.
const contacts: EmergencyContact[] = [
  {
    id: 'c1',
    name: 'Pedro Santos',
    relationship: 'Brother',
    phone: '0917 555 0144',
  },
  {
    id: 'c2',
    name: 'Rosa Santos',
    relationship: 'Mother',
    phone: '0917 555 0133',
    alternatePhone: '(02) 8555 0199',
    language: 'Tagalog',
    primary: true,
  },
]

const panel = (name = 'Emergency contacts') => screen.getByRole('region', { name })
const rows = () => within(screen.getByRole('list')).getAllByRole('listitem')

describe('EmergencyContactCardList', () => {
  it('puts one ruled row per contact, primary first, with a count', () => {
    render(<EmergencyContactCardList contacts={contacts} />)
    expect(panel()).toHaveAttribute('data-slot', 'emergency-contact-card-list')
    expect(within(panel()).getByText('2 contacts')).toBeInTheDocument()
    const [first, second] = rows()
    expect(first).toHaveTextContent('Rosa Santos')
    expect(within(first!).getByText('Mother')).toBeInTheDocument()
    expect(second).toHaveTextContent('Pedro Santos')
    expect(within(second!).getByText('Brother')).toBeInTheDocument()
  })

  it('says "Call first" in words for the primary only', () => {
    render(<EmergencyContactCardList contacts={contacts} />)
    const [first, second] = rows()
    expect(within(first!).getByText('Call first')).toBeInTheDocument()
    expect(within(second!).queryByText('Call first')).not.toBeInTheDocument()
  })

  it('makes the call link prominent with the number in full', () => {
    render(<EmergencyContactCardList contacts={contacts} />)
    const call = screen.getByRole('link', { name: 'Call Rosa Santos, 0917 555 0133' })
    expect(call).toHaveAttribute('href', 'tel:09175550133')
    expect(call).toHaveTextContent('0917 555 0133')
    expect(call).toHaveAttribute('data-slot', 'button')
  })

  it('shows the alternate phone and the language under the name', () => {
    render(<EmergencyContactCardList contacts={contacts} />)
    const first = rows()[0]!
    expect(
      within(first).getByRole('link', { name: /Alternate phone.*\(02\) 8555 0199/ }),
    ).toHaveAttribute('href', 'tel:(02)85550199')
    expect(within(first).getByText('Speaks Tagalog')).toBeInTheDocument()
  })

  it('reports a contact when the name is chosen, by mouse and keyboard', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<EmergencyContactCardList contacts={contacts} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Pedro Santos' }))
    screen.getByRole('button', { name: 'Rosa Santos' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenNthCalledWith(1, contacts[0])
    expect(onSelect).toHaveBeenNthCalledWith(2, contacts[1])
  })

  it('keeps the input order with sort none', () => {
    render(<EmergencyContactCardList contacts={contacts} sort="none" />)
    expect(rows()[0]).toHaveTextContent('Pedro Santos')
  })

  it('says so when there are no contacts', () => {
    render(<EmergencyContactCardList contacts={[]} />)
    expect(within(panel()).getByText('No emergency contacts on file')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('shows placeholder rows while loading', () => {
    const { container } = render(<EmergencyContactCardList contacts={contacts} loading />)
    expect(panel()).toHaveAttribute('aria-busy', 'true')
    expect(
      container.querySelectorAll('[data-slot="emergency-contact-card-list-skeleton"]'),
    ).toHaveLength(2)
    expect(screen.queryByText('Rosa Santos')).not.toBeInTheDocument()
  })

  it('renders a custom title and actions and forwards props', () => {
    render(
      <EmergencyContactCardList
        contacts={contacts}
        title="Next of kin"
        id="kin"
        className="w-80"
        actions={<button type="button">Add</button>}
      />,
    )
    const root = panel('Next of kin')
    expect(root).toHaveAttribute('id', 'kin')
    expect(root).toHaveClass('w-80')
    expect(within(root).getByRole('button', { name: 'Add' })).toBeInTheDocument()
  })

  it.each(['default', 'plain', 'muted'] as const)(
    'the %s look keeps the same content',
    (variant) => {
      render(<EmergencyContactCardList contacts={contacts} variant={variant} dense />)
      expect(panel()).toHaveAttribute('data-variant', variant)
      expect(panel()).toHaveAttribute('data-dense', 'true')
      expect(rows()).toHaveLength(2)
      expect(within(rows()[0]!).getByText('Call first')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: /Call Pedro Santos/ })).toBeInTheDocument()
    },
  )

  it('exports its variants', () => {
    expect(emergencyContactCardListVariants({ variant: 'muted' })).toContain('bg-muted/50')
  })
})
