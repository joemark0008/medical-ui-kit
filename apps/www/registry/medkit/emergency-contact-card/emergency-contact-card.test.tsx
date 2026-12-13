import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { EmergencyContact } from '@/lib/medkit'
import {
  EmergencyContactCard,
  EmergencyContactItem,
  emergencyContactCardVariants,
  summarizeEmergencyContacts,
} from './emergency-contact-card'

const variants = ['default', 'plain', 'outline'] as const

// Fictional contacts.
const contacts: EmergencyContact[] = [
  {
    id: 'e1',
    name: 'Jose Santos',
    relationship: 'Spouse',
    phone: '+63 900 111 1111',
    email: 'j.santos@example.test',
    address: { line1: '12 Rizal Ave', city: 'Quezon City' },
    note: 'Works nights',
  },
  {
    id: 'e2',
    name: 'Ana Reyes',
    relationship: 'Sister',
    phone: '+63 900 222 2222',
    alternatePhone: '+63 2 8123 4567',
    primary: true,
    language: 'Tagalog',
  },
]

describe('EmergencyContactCard', () => {
  it('is a region named by the title with the primary contact first', () => {
    render(<EmergencyContactCard contacts={contacts} />)
    const region = screen.getByRole('region', { name: 'Emergency contacts' })
    expect(region).toHaveAttribute('data-slot', 'emergency-contact-card')
    expect(region).toHaveTextContent('2 contacts')
    const rows = within(screen.getByRole('list', { name: 'Emergency contacts' })).getAllByRole(
      'listitem',
    )
    expect(rows.map((row) => row.textContent)).toEqual([
      expect.stringContaining('Ana Reyes'),
      expect.stringContaining('Jose Santos'),
    ])
    expect(rows[0]).toHaveAttribute('data-primary', 'true')
    expect(within(rows[0]).getByText('Call first')).toBeInTheDocument()
  })

  it('keeps the input order when asked', () => {
    render(<EmergencyContactCard contacts={contacts} sort="none" />)
    const rows = screen.getAllByRole('listitem')
    expect(rows[0]).toHaveTextContent('Jose Santos')
  })

  it('shows relationship, phones, email, address, language and note', () => {
    render(<EmergencyContactCard contacts={contacts} />)
    const santos = screen.getByText('Jose Santos').closest('li')!
    expect(santos).toHaveTextContent('Spouse')
    expect(
      within(santos).getByRole('link', { name: /^Phone\s*\+63 900 111 1111$/ }),
    ).toHaveAttribute('href', 'tel:+639001111111')
    expect(
      within(santos).getByRole('link', { name: /^Email\s*j\.santos@example\.test$/ }),
    ).toHaveAttribute('href', 'mailto:j.santos@example.test')
    expect(santos).toHaveTextContent('12 Rizal Ave, Quezon City')
    expect(santos).toHaveTextContent('Works nights')
    const reyes = screen.getByText('Ana Reyes').closest('li')!
    expect(
      within(reyes).getByRole('link', { name: /^Alternate phone\s*\+63 2 8123 4567$/ }),
    ).toBeInTheDocument()
    expect(reyes).toHaveTextContent('Speaks Tagalog')
  })

  it('says in words when there are no contacts', () => {
    render(<EmergencyContactCard contacts={[]} />)
    expect(screen.getByText('No emergency contacts on file')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(summarizeEmergencyContacts([])).toBe('')
    expect(summarizeEmergencyContacts([contacts[0]])).toBe('1 contact')
  })

  it('reports the selected contact from the name button', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<EmergencyContactCard contacts={contacts} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Jose Santos' }))
    expect(onSelect).toHaveBeenCalledWith(contacts[0])
  })

  it('shows skeleton rows while loading', () => {
    render(<EmergencyContactCard contacts={contacts} loading loadingRows={3} />)
    const region = screen.getByRole('region', { name: 'Emergency contacts' })
    expect(region).toHaveAttribute('aria-busy', 'true')
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(region.querySelectorAll('[data-slot="emergency-contact-skeleton"]')).toHaveLength(3)
  })

  it('renders a title, actions, variants and density', () => {
    render(
      <EmergencyContactCard
        contacts={contacts}
        title="Who to call"
        actions={<button type="button">Add</button>}
        variant="outline"
        dense
      />,
    )
    const region = screen.getByRole('region', { name: 'Who to call' })
    expect(region).toHaveAttribute('data-variant', 'outline')
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(within(region).getByRole('button', { name: 'Add' })).toBeInTheDocument()
    // Dense rows keep the name, relationship and first phone only.
    const reyes = screen.getByText('Ana Reyes').closest('li')!
    expect(reyes).toHaveTextContent('Sister')
    expect(within(reyes).queryByText(/Speaks/)).not.toBeInTheDocument()
    for (const variant of variants) {
      expect(emergencyContactCardVariants({ variant })).toBeTypeOf('string')
    }
    expect(emergencyContactCardVariants({ variant: 'plain' })).toContain('bg-transparent')
  })

  it('renders one item standalone in a list', () => {
    render(
      <ul>
        <EmergencyContactItem contact={contacts[1]} />
      </ul>,
    )
    const item = screen.getByRole('listitem')
    expect(item).toHaveAttribute('data-slot', 'emergency-contact')
    expect(item).toHaveTextContent('Ana Reyes')
  })
})
