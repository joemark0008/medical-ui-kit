import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeAll, vi } from 'vitest'
import type { PermissionRole, SystemUser } from '@/lib/medkit'
import {
  UserList,
  sortSystemUsers,
  systemUserRoleNames,
  userListVariants,
  type UserListAction,
} from './user-list'

// Radix Select and DropdownMenu need these in jsdom.
beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn()
  Element.prototype.hasPointerCapture = vi.fn(() => false)
  Element.prototype.releasePointerCapture = vi.fn()
})

// Fictional accounts of a fictional clinic.
const roles: PermissionRole[] = [
  { id: 'admin', name: 'Administrator', locked: true },
  { id: 'doctor', name: 'Physician' },
  { id: 'nurse', name: 'Nurse' },
]

const users: SystemUser[] = [
  {
    id: 'u1',
    name: 'Ana Reyes',
    username: 'areyes',
    email: 'ana.reyes@clinic.example',
    roleIds: ['nurse'],
    status: 'active',
    mfa: true,
    lastSignInAt: '2026-12-14T08:00:00Z',
  },
  {
    id: 'u2',
    name: 'Ben Cruz',
    email: 'ben.cruz@clinic.example',
    roleIds: ['doctor', 'admin'],
    status: 'locked',
    mfa: false,
    lastSignInAt: '2026-12-10T17:30:00Z',
  },
  { id: 'u3', name: 'Carla Dizon', email: 'carla@clinic.example', status: 'invited' },
  {
    id: 'u4',
    name: 'Dante Lim',
    username: 'dlim',
    roleIds: ['retired-role'],
    status: 'suspended',
    mfa: true,
    lastSignInAt: '2026-11-02T09:00:00Z',
  },
  {
    id: 'u5',
    name: 'Elena Santos',
    username: 'esantos',
    roleIds: ['doctor'],
    status: 'deactivated',
    lastSignInAt: '2026-06-01T09:00:00Z',
  },
]

const actions: UserListAction[] = [
  { id: 'edit', label: 'Edit' },
  { id: 'reset', label: 'Reset password', disabled: (u) => u.status === 'invited' },
  { id: 'reactivate', label: 'Reactivate', hidden: (u) => u.status === 'active' },
  { id: 'suspend', label: 'Suspend', destructive: true, hidden: (u) => u.status !== 'active' },
]

function bodyRows() {
  return within(screen.getByRole('table')).getAllByRole('row').slice(1)
}

describe('UserList', () => {
  it('lists users by name with roles, status in words, two-factor and last sign-in', () => {
    render(<UserList users={users} roles={roles} timeZone="UTC" />)
    expect(screen.getByRole('region', { name: 'Users' })).toBeInTheDocument()
    const rows = bodyRows()
    expect(rows).toHaveLength(5)
    expect(
      within(rows[0])
        .getAllByRole('cell')
        .map((c) => c.textContent),
    ).toEqual(['AR' + 'Ana Reyes@areyes', 'Nurse', 'Active', 'On', '14 Dec 2026, 08:00'])
    expect(within(rows[1]).getByText('ben.cruz@clinic.example')).toBeInTheDocument()
    expect(within(rows[1]).getByText('Physician')).toBeInTheDocument()
    expect(within(rows[1]).getByText('Administrator')).toBeInTheDocument()
    expect(within(rows[1]).getByText('Locked')).toHaveClass('text-medkit-critical')
    expect(within(rows[1]).getByText('Off')).toHaveClass('text-medkit-abnormal')
    expect(within(rows[2]).getByText('No role')).toBeInTheDocument()
    expect(within(rows[2]).getByText('Never')).toBeInTheDocument()
    expect(within(rows[3]).getByText('retired-role')).toBeInTheDocument()
    expect(screen.getByText('5 users')).toBeInTheDocument()
  })

  it('searches name, username and email with a live count', async () => {
    const user = userEvent.setup({ delay: null })
    render(<UserList users={users} roles={roles} />)
    await user.type(screen.getByLabelText('Search'), 'reyes')
    expect(bodyRows()).toHaveLength(1)
    expect(screen.getByText('1 of 5 users')).toBeInTheDocument()
    await user.clear(screen.getByLabelText('Search'))
    await user.type(screen.getByLabelText('Search'), 'dlim')
    expect(within(bodyRows()[0]).getByText('Dante Lim')).toBeInTheDocument()
    await user.clear(screen.getByLabelText('Search'))
    await user.type(screen.getByLabelText('Search'), 'nobody')
    expect(screen.getByText('No users match')).toBeInTheDocument()
  }, 15000)

  it('filters by status and role', async () => {
    const user = userEvent.setup({ delay: null })
    render(<UserList users={users} roles={roles} />)
    await user.click(screen.getByRole('combobox', { name: 'Status' }))
    await user.click(screen.getByRole('option', { name: 'Locked' }))
    expect(bodyRows()).toHaveLength(1)
    expect(within(bodyRows()[0]).getByText('Ben Cruz')).toBeInTheDocument()
    await user.click(screen.getByRole('combobox', { name: 'Status' }))
    await user.click(screen.getByRole('option', { name: 'All statuses' }))
    await user.click(screen.getByRole('combobox', { name: 'Role' }))
    await user.click(screen.getByRole('option', { name: 'Physician' }))
    expect(bodyRows().map((r) => within(r).getAllByRole('cell')[0].textContent)).toEqual([
      'BCBen Cruzben.cruz@clinic.example',
      'ESElena Santos@esantos',
    ])
  }, 15000)

  it('starts from defaultStatus and defaultRole', () => {
    render(<UserList users={users} roles={roles} defaultStatus="active" defaultRole="nurse" />)
    expect(bodyRows()).toHaveLength(1)
  })

  it('sorts by name and by last sign-in through header buttons', async () => {
    const user = userEvent.setup({ delay: null })
    render(<UserList users={users} />)
    const nameHeader = screen.getByRole('columnheader', { name: /User/ })
    expect(nameHeader).toHaveAttribute('aria-sort', 'ascending')
    await user.click(within(nameHeader).getByRole('button'))
    expect(nameHeader).toHaveAttribute('aria-sort', 'descending')
    expect(within(bodyRows()[0]).getByText('Elena Santos')).toBeInTheDocument()
    const signIn = screen.getByRole('columnheader', { name: /Last sign-in/ })
    await user.click(within(signIn).getByRole('button'))
    expect(signIn).toHaveAttribute('aria-sort', 'descending')
    expect(nameHeader).toHaveAttribute('aria-sort', 'none')
    expect(within(bodyRows()[0]).getByText('Ana Reyes')).toBeInTheDocument()
    expect(within(bodyRows()[4]).getByText('Carla Dizon')).toBeInTheDocument()
  }, 15000)

  it('opens a per-user menu and reports the chosen action', async () => {
    const user = userEvent.setup({ delay: null })
    const onAction = vi.fn()
    const onSelect = vi.fn()
    render(<UserList users={users} actions={actions} onAction={onAction} onSelect={onSelect} />)
    await user.click(screen.getByRole('button', { name: 'Actions for Ana Reyes' }))
    const menu = screen.getByRole('menu')
    expect(within(menu).queryByRole('menuitem', { name: 'Reactivate' })).not.toBeInTheDocument()
    await user.click(within(menu).getByRole('menuitem', { name: 'Suspend' }))
    expect(onAction).toHaveBeenCalledWith('suspend', users[0])
    expect(onSelect).not.toHaveBeenCalled()

    await user.click(screen.getByRole('button', { name: 'Actions for Carla Dizon' }))
    expect(screen.getByRole('menuitem', { name: 'Reset password' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    expect(screen.getByRole('menuitem', { name: 'Reactivate' })).toBeInTheDocument()
  }, 15000)

  it('selects rows by click, Enter and Space', async () => {
    const user = userEvent.setup({ delay: null })
    const onSelect = vi.fn()
    render(<UserList users={users} onSelect={onSelect} selectedId="u2" />)
    const rows = bodyRows()
    expect(rows[1]).toHaveAttribute('aria-selected', 'true')
    await user.click(within(rows[0]).getByText('Ana Reyes'))
    expect(onSelect).toHaveBeenLastCalledWith(users[0])
    rows[2].focus()
    await user.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith(users[2])
    rows[3].focus()
    await user.keyboard(' ')
    expect(onSelect).toHaveBeenLastCalledWith(users[3])
  }, 15000)

  it('shows a header, loading and empty states', () => {
    const { rerender } = render(
      <UserList
        users={[]}
        title="Clinic users"
        description="Everyone who can sign in"
        headerActions={<button type="button">Invite user</button>}
      />,
    )
    expect(screen.getByRole('region', { name: 'Clinic users' })).toBeInTheDocument()
    expect(screen.getByText('Everyone who can sign in')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Invite user' })).toBeInTheDocument()
    expect(screen.getByText('No users yet')).toBeInTheDocument()
    rerender(<UserList users={users} loading hideToolbar />)
    expect(screen.getByRole('region')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByText('Loading users')).toBeInTheDocument()
    expect(screen.queryByText('Ana Reyes')).not.toBeInTheDocument()
    expect(screen.queryByLabelText('Search')).not.toBeInTheDocument()
  })

  it.each(['default', 'striped', 'plain'] as const)('renders the %s look', (variant) => {
    render(<UserList users={users} roles={roles} variant={variant} dense />)
    const region = screen.getByRole('region', { name: 'Users' })
    expect(region).toHaveAttribute('data-variant', variant)
    expect(region).toHaveAttribute('data-dense', 'true')
    expect(bodyRows()).toHaveLength(5)
    expect(screen.getAllByText('Locked').length).toBeGreaterThan(0)
  })

  it('exports helpers and variants', () => {
    expect(userListVariants({ variant: 'striped' })).toContain('bg-card')
    expect(systemUserRoleNames(users[1], roles)).toEqual(['Physician', 'Administrator'])
    expect(
      sortSystemUsers(users, { key: 'lastSignIn', direction: 'asc' }).map((u) => u.id),
    ).toEqual(['u3', 'u5', 'u4', 'u2', 'u1'])
  })
})
