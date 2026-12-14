import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi } from 'vitest'
import type { Permission, PermissionGrants, PermissionRole } from '@/lib/medkit'
import { PermissionMatrix, permissionMatrixVariants } from './permission-matrix'

const variants = ['default', 'plain', 'striped'] as const

// Fictional catalogue.
const permissions: Permission[] = [
  { id: 'patients.read', label: 'View charts', group: 'Patients', description: 'Open a chart' },
  { id: 'vitals.write', label: 'Record vitals', group: 'Patients' },
  { id: 'orders.sign', label: 'Sign orders', group: 'Orders' },
  { id: 'records.export', label: 'Export records', group: 'Admin', sensitive: true },
]
const roles: PermissionRole[] = [
  { id: 'admin', name: 'Administrator', locked: true },
  { id: 'nurse', name: 'Nurse' },
]
const grants: PermissionGrants = {
  admin: ['patients.read', 'vitals.write', 'orders.sign', 'records.export'],
  nurse: ['patients.read'],
}

describe('PermissionMatrix', () => {
  it.each(variants)('shows roles, groups and grants in the %s look', (variant) => {
    render(
      <PermissionMatrix permissions={permissions} roles={roles} value={grants} variant={variant} />,
    )
    const region = screen.getByRole('region', { name: 'Role permissions' })
    expect(region).toHaveAttribute('data-variant', variant)
    expect(screen.getByText('4 permissions · 2 roles')).toBeInTheDocument()
    expect(screen.getByRole('columnheader', { name: /Nurse/ })).toHaveTextContent('1 of 4')
    expect(screen.getByRole('rowheader', { name: /Export records/ })).toHaveTextContent('Sensitive')
    expect(screen.getByRole('checkbox', { name: 'View charts for Nurse' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Record vitals for Nurse' })).not.toBeChecked()
    expect(
      screen.getByRole('checkbox', { name: 'All Patients permissions for Nurse' }),
    ).toHaveAttribute('aria-checked', 'mixed')
    expect(screen.getByRole('img', { name: 'Locked' })).toBeInTheDocument()
  })

  it('grants one permission from the keyboard', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <PermissionMatrix
        permissions={permissions}
        roles={roles}
        defaultValue={grants}
        onValueChange={onValueChange}
      />,
    )
    const box = screen.getByRole('checkbox', { name: 'Record vitals for Nurse' })
    box.focus()
    await user.keyboard(' ')
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ nurse: ['patients.read', 'vitals.write'] }),
      { roleId: 'nurse', permissionIds: ['vitals.write'], granted: true },
    )
    expect(box).toBeChecked()
    expect(
      screen.getByRole('checkbox', { name: 'All Patients permissions for Nurse' }),
    ).toBeChecked()
  })

  it('grants and revokes a whole group', async () => {
    const user = userEvent.setup()
    const onValueChange = vi.fn()
    render(
      <PermissionMatrix
        permissions={permissions}
        roles={roles}
        defaultValue={grants}
        onValueChange={onValueChange}
      />,
    )
    const group = screen.getByRole('checkbox', { name: 'All Patients permissions for Nurse' })
    await user.click(group)
    expect(onValueChange).toHaveBeenLastCalledWith(expect.anything(), {
      roleId: 'nurse',
      permissionIds: ['patients.read', 'vitals.write'],
      granted: true,
    })
    await user.click(group)
    expect(onValueChange).toHaveBeenLastCalledWith(
      expect.objectContaining({ nurse: [] }),
      expect.objectContaining({ granted: false }),
    )
    expect(screen.getByRole('checkbox', { name: 'View charts for Nurse' })).not.toBeChecked()
  })

  it('locks system roles and honours readOnly', () => {
    const { rerender } = render(
      <PermissionMatrix permissions={permissions} roles={roles} value={grants} />,
    )
    expect(screen.getByRole('checkbox', { name: 'Sign orders for Administrator' })).toBeDisabled()
    expect(screen.getByRole('checkbox', { name: 'Sign orders for Nurse' })).toBeEnabled()
    rerender(<PermissionMatrix permissions={permissions} roles={roles} value={grants} readOnly />)
    expect(screen.getByRole('checkbox', { name: 'Sign orders for Nurse' })).toBeDisabled()
  })

  it('renders empty, loading and dense states', () => {
    const { rerender, container } = render(<PermissionMatrix permissions={[]} roles={roles} />)
    expect(screen.getByText('No permissions defined')).toBeInTheDocument()
    rerender(<PermissionMatrix permissions={permissions} roles={[]} />)
    expect(screen.getByText('No roles defined')).toBeInTheDocument()
    rerender(<PermissionMatrix permissions={permissions} roles={roles} loading />)
    expect(screen.getByRole('region')).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelector('[data-slot=permission-skeleton]')).toBeInTheDocument()
    rerender(<PermissionMatrix permissions={permissions} roles={roles} value={grants} dense />)
    expect(screen.queryByText('Open a chart')).not.toBeInTheDocument()
    expect(screen.getByRole('region')).toHaveAttribute('data-dense', 'true')
  })

  it('forwards props and exposes the variant classes', () => {
    render(
      <PermissionMatrix
        permissions={permissions}
        roles={roles}
        title="Ward roles"
        className="custom"
        data-testid="matrix"
      />,
    )
    expect(screen.getByTestId('matrix')).toHaveClass('custom')
    expect(screen.getByRole('region', { name: 'Ward roles' })).toBeInTheDocument()
    expect(permissionMatrixVariants({ variant: 'striped' })).toContain('nth-child')
  })
})
