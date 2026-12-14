import type { Permission, PermissionGrants, PermissionRole } from '@registry/medkit/lib/medkit'

// Fictional catalogue for a small clinic system.
export const demoPermissions: Permission[] = [
  {
    id: 'patients.read',
    label: 'View patient charts',
    group: 'Patients',
    description: 'Open the chart, problems and allergies',
  },
  { id: 'patients.write', label: 'Edit demographics', group: 'Patients' },
  { id: 'vitals.write', label: 'Record vitals', group: 'Patients' },
  {
    id: 'patients.breakglass',
    label: 'Break-glass access',
    group: 'Patients',
    description: 'Open a restricted chart in an emergency; always audited',
    sensitive: true,
  },
  { id: 'orders.create', label: 'Write orders', group: 'Orders' },
  { id: 'orders.sign', label: 'Sign orders', group: 'Orders' },
  { id: 'meds.administer', label: 'Administer medication', group: 'Orders' },
  { id: 'billing.invoice', label: 'Issue invoices', group: 'Billing' },
  { id: 'billing.void', label: 'Void payments', group: 'Billing', sensitive: true },
  { id: 'admin.users', label: 'Manage users', group: 'Administration' },
  {
    id: 'admin.export',
    label: 'Export records',
    group: 'Administration',
    description: 'Download patient data in bulk',
    sensitive: true,
  },
]

export const demoRoles: PermissionRole[] = [
  { id: 'admin', name: 'Administrator', locked: true, description: 'Full access' },
  { id: 'doctor', name: 'Doctor', description: 'Attending and resident physicians' },
  { id: 'nurse', name: 'Nurse', description: 'Ward and clinic nurses' },
  { id: 'clerk', name: 'Billing clerk', description: 'Front desk and cashier' },
]

export const demoGrants: PermissionGrants = {
  admin: demoPermissions.map((p) => p.id),
  doctor: [
    'patients.read',
    'patients.write',
    'patients.breakglass',
    'orders.create',
    'orders.sign',
  ],
  nurse: ['patients.read', 'vitals.write', 'meds.administer'],
  clerk: ['billing.invoice'],
}
