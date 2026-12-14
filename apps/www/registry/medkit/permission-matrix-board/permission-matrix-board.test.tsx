import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Permission, PermissionGrants, PermissionRole } from '@/lib/medkit'
import { PermissionMatrixBoard, permissionMatrixBoardVariants } from './permission-matrix-board'

const variants = ['default', 'plain', 'outline'] as const

// Fictional catalogue.
const permissions: Permission[] = [
  { id: 'patients.read', label: 'View charts', group: 'Patients', description: 'Open a chart' },
  { id: 'vitals.write', label: 'Record vitals', group: 'Patients' },
  { id: 'orders.sign', label: 'Sign orders', group: 'Orders' },
  { id: 'records.export', label: 'Export records', group: 'Admin', sensitive: true },
]
const roles: PermissionRole[] = [
  { id: 'nurse', name: 'Nurse' },
  { id: 'admin', name: 'Administrator', locked: true },
]
const grants: PermissionGrants = {
  admin: ['patients.read', 'vitals.write', 'orders.sign', 'records.export'],
  nurse: ['patients.read'],
}

const column = (name: RegExp) => screen.getByRole('region', { name })
const dataTransfer = () => {
  const store: Record<string, string> = {}
  return {
    setData: (type: string, value: string) => (store[type] = value),
    getData: (type: string) => store[type] ?? '',
    effectAllowed: 'all',
    dropEffect: 'none',
  }
}

describe('PermissionMatrixBoard', () => {
  it.each(variants)('splits the active role into columns in the %s look', (variant) => {
    render(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        value={grants}
        variant={variant}
      />,
    )
    expect(screen.getByRole('region', { name: 'Role permissions' })).toHaveAttribute(
      'data-variant',
      variant,
    )
    expect(screen.getByRole('tab', { name: /Nurse/ })).toHaveAttribute('aria-selected', 'true')
    expect(within(column(/^Granted/)).getByText('View charts')).toBeInTheDocument()
    const available = column(/^Available/)
    expect(within(available).getByText('Record vitals')).toBeInTheDocument()
    expect(within(available).getByText('Sensitive')).toBeInTheDocument()
    expect(within(available).getByRole('list', { name: 'Available: Orders' })).toBeInTheDocument()
  })

  it('grants by drag and drop and announces it', () => {
    const onValueChange = vi.fn()
    render(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        defaultValue={grants}
        onValueChange={onValueChange}
      />,
    )
    const card = within(column(/^Available/))
      .getByText('Record vitals')
      .closest('li') as HTMLElement
    expect(card).toHaveAttribute('draggable', 'true')
    const transfer = dataTransfer()
    fireEvent.dragStart(card, { dataTransfer: transfer })
    const target = column(/^Granted/)
    fireEvent.dragEnter(target, { dataTransfer: transfer })
    expect(target).toHaveAttribute('data-drop-target', 'true')
    fireEvent.dragOver(target, { dataTransfer: transfer })
    fireEvent.drop(target, { dataTransfer: transfer })
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ nurse: ['patients.read', 'vitals.write'] }),
      { roleId: 'nurse', permissionIds: ['vitals.write'], granted: true },
    )
    expect(within(column(/^Granted/)).getByText('Record vitals')).toBeInTheDocument()
    expect(screen.getByText('Granted Record vitals to Nurse')).toBeInTheDocument()
  })

  it('ignores a drop on the column the card came from', () => {
    const onValueChange = vi.fn()
    render(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        defaultValue={grants}
        onValueChange={onValueChange}
      />,
    )
    const available = column(/^Available/)
    const card = within(available).getByText('Sign orders').closest('li') as HTMLElement
    const transfer = dataTransfer()
    fireEvent.dragStart(card, { dataTransfer: transfer })
    fireEvent.drop(available, { dataTransfer: transfer })
    expect(onValueChange).not.toHaveBeenCalled()
  })

  it('moves cards with buttons from the keyboard', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        defaultValue={grants}
        onValueChange={onValueChange}
      />,
    )
    screen.getByRole('button', { name: 'Revoke View charts from Nurse' }).focus()
    await user.keyboard('{Enter}')
    expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ nurse: [] }), {
      roleId: 'nurse',
      permissionIds: ['patients.read'],
      granted: false,
    })
    await user.click(screen.getByRole('button', { name: 'Grant all to Nurse' }))
    expect(onValueChange).toHaveBeenLastCalledWith(expect.anything(), {
      roleId: 'nurse',
      permissionIds: ['patients.read', 'vitals.write', 'orders.sign', 'records.export'],
      granted: true,
    })
    expect(screen.getByText('Every permission is granted')).toBeInTheDocument()
    expect(screen.getByText('Granted 4 permissions to Nurse')).toBeInTheDocument()
  })

  it('switches roles and keeps locked roles read-only', async () => {
    const user = userEvent.setup()
    const onRoleChange = vi.fn()
    render(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        value={grants}
        onRoleChange={onRoleChange}
      />,
    )
    await user.click(screen.getByRole('tab', { name: /Administrator/ }))
    expect(onRoleChange).toHaveBeenCalledWith('admin')
    expect(screen.getByText('Locked: managed by the system')).toBeInTheDocument()
    expect(within(column(/^Granted/)).getAllByRole('listitem')).toHaveLength(4)
    expect(screen.queryByRole('button', { name: /^Revoke/ })).not.toBeInTheDocument()
    expect(
      within(column(/^Granted/))
        .getByText('Sign orders')
        .closest('li'),
    ).toHaveAttribute('draggable', 'false')
  })

  it('honours controlled role and readOnly', () => {
    render(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        value={grants}
        role="admin"
        readOnly
      />,
    )
    expect(screen.getByRole('tab', { name: /Administrator/ })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.queryByRole('button', { name: /^Grant/ })).not.toBeInTheDocument()
  })

  it('renders empty, loading and dense states and forwards props', () => {
    const { rerender, container } = render(<PermissionMatrixBoard permissions={[]} roles={roles} />)
    expect(screen.getByText('No permissions defined')).toBeInTheDocument()
    rerender(<PermissionMatrixBoard permissions={permissions} roles={[]} />)
    expect(screen.getByText('No roles defined')).toBeInTheDocument()
    rerender(<PermissionMatrixBoard permissions={permissions} roles={roles} loading />)
    expect(container.querySelector('[data-slot=permission-board-skeleton]')).toBeInTheDocument()
    rerender(
      <PermissionMatrixBoard
        permissions={permissions}
        roles={roles}
        value={grants}
        dense
        className="custom"
        data-testid="board"
      />,
    )
    expect(screen.queryByText('Open a chart')).not.toBeInTheDocument()
    expect(screen.getByTestId('board')).toHaveClass('custom')
    expect(screen.getByTestId('board')).toHaveAttribute('data-dense', 'true')
    expect(permissionMatrixBoardVariants({ variant: 'outline' })).toContain('shadow-none')
  })
})
