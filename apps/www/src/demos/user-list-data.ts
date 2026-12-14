import { KeyRound, LockOpen, Pencil, RotateCcw, UserX } from 'lucide-react'
import type { SystemUser, SystemUserStatus } from '@registry/medkit/lib/medkit'
import type { UserListAction } from '@registry/medkit/user-list/user-list'

export { demoRoles } from './permission-matrix-data'

// Fictional accounts of a fictional clinic; roles are the permission matrix's demo roles.
export const demoUsers: SystemUser[] = [
  {
    id: 'u1',
    name: 'Dr. Liwayway Magsaysay',
    username: 'lmagsaysay',
    email: 'l.magsaysay@clinic.example',
    roleIds: ['doctor'],
    department: 'Internal medicine',
    status: 'active',
    mfa: true,
    lastSignInAt: '2026-12-14T07:58:00Z',
  },
  {
    id: 'u2',
    name: 'Ana Reyes',
    username: 'areyes',
    email: 'a.reyes@clinic.example',
    roleIds: ['nurse'],
    department: 'Outpatient',
    status: 'active',
    mfa: true,
    lastSignInAt: '2026-12-14T06:45:00Z',
  },
  {
    id: 'u3',
    name: 'Ben Cruz',
    username: 'bcruz',
    email: 'b.cruz@clinic.example',
    roleIds: ['clerk'],
    department: 'Billing',
    status: 'locked',
    mfa: false,
    lastSignInAt: '2026-12-13T17:30:00Z',
  },
  {
    id: 'u4',
    name: 'Carla Dizon',
    email: 'c.dizon@clinic.example',
    roleIds: ['nurse'],
    department: 'Emergency',
    status: 'invited',
  },
  {
    id: 'u5',
    name: 'Ramon Villanueva',
    username: 'rvillanueva',
    email: 'r.villanueva@clinic.example',
    roleIds: ['admin', 'doctor'],
    department: 'Administration',
    status: 'active',
    mfa: true,
    lastSignInAt: '2026-12-12T10:15:00Z',
  },
  {
    id: 'u6',
    name: 'Dante Lim',
    username: 'dlim',
    email: 'd.lim@clinic.example',
    roleIds: ['clerk'],
    department: 'Front desk',
    status: 'suspended',
    mfa: false,
    lastSignInAt: '2026-11-02T09:00:00Z',
  },
  {
    id: 'u7',
    name: 'Elena Santos',
    username: 'esantos',
    roleIds: ['doctor'],
    department: 'Pediatrics',
    status: 'deactivated',
    mfa: true,
    lastSignInAt: '2026-06-30T16:20:00Z',
  },
]

export const demoUserActions: UserListAction[] = [
  { id: 'edit', label: 'Edit', icon: Pencil },
  {
    id: 'reset-password',
    label: 'Reset password',
    icon: KeyRound,
    disabled: (user) => user.status === 'invited' || user.status === 'deactivated',
  },
  { id: 'unlock', label: 'Unlock', icon: LockOpen, hidden: (user) => user.status !== 'locked' },
  {
    id: 'reactivate',
    label: 'Reactivate',
    icon: RotateCcw,
    hidden: (user) => user.status !== 'suspended' && user.status !== 'deactivated',
  },
  {
    id: 'suspend',
    label: 'Suspend',
    icon: UserX,
    destructive: true,
    hidden: (user) => user.status !== 'active',
  },
]

const nextStatus: Partial<Record<string, SystemUserStatus>> = {
  unlock: 'active',
  reactivate: 'active',
  suspend: 'suspended',
}

/** What the demo does with an action: change the status, or say what would happen. */
export function applyDemoAction(
  users: SystemUser[],
  actionId: string,
  user: SystemUser,
): { users: SystemUser[]; message: string } {
  const status = nextStatus[actionId]
  const label = demoUserActions.find((a) => a.id === actionId)?.label ?? actionId
  if (!status) return { users, message: `${label}: ${user.name}` }
  return {
    users: users.map((u) => (u.id === user.id ? { ...u, status } : u)),
    message: `${label}: ${user.name} is now ${status}`,
  }
}
