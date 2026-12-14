import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, vi } from 'vitest'
import type { PermissionRole, SystemUser } from '@/lib/medkit'
import type { UserListAction } from '@/components/user-list'
import { UserListCards, userListCardsVariants } from './user-list-cards'

// Radix Select and DropdownMenu need these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

// Fictional accounts of a fictional clinic.
const roles: PermissionRole[] = [
  { id: 'doctor', name: 'Physician' },
  { id: 'nurse', name: 'Nurse' },
]

const users: SystemUser[] = [
  {
    id: 'u2',
    name: 'Ben Cruz',
    email: 'ben.cruz@clinic.example',
    roleIds: ['doctor'],
    department: 'Outpatient',
    status: 'locked',
    lastSignInAt: '2026-12-10T17:30:00Z',
  },
  {
    id: 'u1',
    name: 'Ana Reyes',
    username: 'areyes',
    roleIds: ['nurse'],
    status: 'active',
    mfa: true,
    lastSignInAt: '2026-12-14T08:00:00Z',
  },
  { id: 'u3', name: 'Carla Dizon', status: 'invited' },
]

const actions: UserListAction[] = [
  { id: 'edit', label: 'Edit' },
  { id: 'unlock', label: 'Unlock', hidden: (u) => u.status !== 'locked' },
]

function cardItems() {
  return screen
    .getAllByRole('listitem')
    .filter((li) => li.querySelector('[data-slot=user-list-card]'))
}

describe('UserListCards', () => {
  it('shows one card per user, by name, with status, roles, two-factor and sign-in', () => {
    render(<UserListCards users={users} roles={roles} timeZone="UTC" />)
    const items = cardItems()
    expect(items).toHaveLength(3)
    expect(within(items[0]).getByText('Ana Reyes')).toBeInTheDocument()
    expect(within(items[0]).getByText('@areyes')).toBeInTheDocument()
    expect(within(items[0]).getByText('Nurse')).toBeInTheDocument()
    expect(within(items[0]).getByText('14 Dec 2026, 08:00')).toBeInTheDocument()
    const ben = items[1]
    expect(within(ben).getByText('Locked')).toHaveClass('text-medkit-critical')
    expect(within(ben).getByText('Outpatient')).toBeInTheDocument()
    expect(within(ben).getByText('Off')).toBeInTheDocument()
    expect(within(items[2]).getByText('Never')).toBeInTheDocument()
    expect(within(items[2]).getByText('No role')).toBeInTheDocument()
    expect(screen.getByText('3 users')).toBeInTheDocument()
  })

  it('shares the toolbar: search and status filter', async () => {
    const user = userEvent.setup({ delay: null })
    render(<UserListCards users={users} roles={roles} />)
    await user.type(screen.getByLabelText('Search'), 'clinic.example')
    expect(cardItems()).toHaveLength(1)
    expect(screen.getByText('1 of 3 users')).toBeInTheDocument()
    await user.clear(screen.getByLabelText('Search'))
    await user.click(screen.getByRole('combobox', { name: 'Status' }))
    await user.click(screen.getByRole('option', { name: 'Suspended' }))
    expect(screen.getByText('No users match')).toBeInTheDocument()
  }, 15000)

  it('selects a card from its name button without the menu selecting it', async () => {
    const user = userEvent.setup({ delay: null })
    const onSelect = vi.fn()
    const onAction = vi.fn()
    render(
      <UserListCards
        users={users}
        actions={actions}
        onAction={onAction}
        onSelect={onSelect}
        selectedId="u1"
      />,
    )
    expect(screen.getByRole('button', { name: 'Ana Reyes' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await user.click(screen.getByRole('button', { name: 'Carla Dizon' }))
    expect(onSelect).toHaveBeenLastCalledWith(users[2])
    screen.getByRole('button', { name: 'Ben Cruz' }).focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(users[0])

    onSelect.mockClear()
    await user.click(screen.getByRole('button', { name: 'Actions for Ben Cruz' }))
    await user.click(screen.getByRole('menuitem', { name: 'Unlock' }))
    expect(onAction).toHaveBeenCalledWith('unlock', users[0])
    expect(onSelect).not.toHaveBeenCalled()
    await user.click(screen.getByRole('button', { name: 'Actions for Ana Reyes' }))
    expect(screen.queryByRole('menuitem', { name: 'Unlock' })).not.toBeInTheDocument()
  }, 15000)

  it('shows loading and empty states', () => {
    const { rerender } = render(<UserListCards users={[]} title="Clinic users" />)
    expect(screen.getByRole('region', { name: 'Clinic users' })).toBeInTheDocument()
    expect(screen.getByText('No users yet')).toBeInTheDocument()
    rerender(<UserListCards users={users} loading />)
    expect(screen.getByText('Loading users')).toBeInTheDocument()
    expect(screen.queryByText('Ana Reyes')).not.toBeInTheDocument()
  })

  it.each(['default', 'muted', 'plain'] as const)('renders the %s look', (variant) => {
    render(<UserListCards users={users} roles={roles} variant={variant} dense />)
    const region = screen.getByRole('region', { name: 'Users' })
    expect(region).toHaveAttribute('data-variant', variant)
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(cardItems()).toHaveLength(3)
    expect(userListCardsVariants({ variant })).toContain('flex')
  })
})
