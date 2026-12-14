# Feature Specification: Permission Matrix (checkbox and drag-and-drop designs)

**Feature**: `084-permission-matrix` · **Created**: 2026-12-14 · **Status**: Implemented

An admin screen that decides what each role in a clinic system may do: view charts, sign
orders, export records, manage users. Two designs on the same records: a checkbox grid of
permissions × roles, and a board where permissions are dragged between "Available" and
"Granted" for one role at a time.

## User Scenarios & Testing

### User Story 1 - Grant permissions to roles with checkboxes (P1)

An administrator sees every permission as a row, grouped by module (Patients, Orders, Admin),
and every role as a column. Ticking a cell grants that permission to the role; the group row's
checkbox grants or revokes the whole group for that role and shows "mixed" when only some are
granted. Sensitive permissions (delete, export, break-glass) carry a "Sensitive" badge with an
icon. A locked role (Administrator) shows its grants but cannot be changed.

**Acceptance**: with Nurse lacking "Record vitals", ticking "Record vitals for Nurse" calls
`onValueChange` with Nurse's list now holding `vitals.write`; ticking the "Patients for
Nurse" group box grants every Patients permission; Administrator's boxes are disabled.

### User Story 2 - Drag permissions onto a role (P1)

On the board, the administrator picks a role from tabs; two columns list the permissions it
lacks ("Available") and has ("Granted"), grouped by module. Dragging a card into the other
column grants or revokes it. Each card also has a Grant/Revoke button, so the same move works
from the keyboard and on touch; each column has "Grant all"/"Revoke all". A live region says
what changed ("Granted Record vitals to Nurse").

**Acceptance**: dropping "Record vitals" on Granted calls `onValueChange` with it granted to
the active role; pressing its "Revoke" button moves it back; a locked role shows no buttons
and cards are not draggable.

### User Story 3 - Fit the screen (P2)

A developer picks a framed, plain or striped look (grid) or framed, plain or outline (board),
and `dense`, without behaviour changing.

### Edge Cases

- No permissions or no roles: "No permissions defined" / "No roles defined".
- `loading` shows skeleton rows; `readOnly` disables every change.
- Grants naming unknown permission ids are kept untouched on change.
- Ungrouped permissions fall under "General".

## Requirements

- **FR-001** Records in `medkit-utils`: `Permission` (id, label, description, group,
  sensitive), `PermissionRole` (id, name, description, locked), `PermissionGrants`
  (role id → permission ids), helpers `groupPermissions`, `hasPermissionGrant`,
  `setPermissionGrant` (immutable).
- **FR-002** Both designs take `permissions`, `roles`, `value`/`defaultValue`/`onValueChange`
  (grants plus a change `{ roleId, permissionIds, granted }`), `readOnly`, `loading`,
  `title`, `description`, `actions`.
- **FR-003** Grid: a `table` with row headers per permission, column headers per role with a
  granted count, a group row per module with a tri-state checkbox per role; every checkbox
  is named "<permission> for <role>".
- **FR-004** Board: shadcn `Tabs` for the role (`role`/`defaultRole`/`onRoleChange`), two
  `section` columns with `ul` lists, native HTML5 drag and drop, per-card buttons, a polite
  live region. No new npm dependency.
- **FR-005** `variant` from exported `permissionMatrixVariants` /
  `permissionMatrixBoardVariants`, `dense`, `data-variant` on the root.
- **FR-006** Docs: category "Billing and admin"; the board is `designOf: 'permission-matrix'`,
  design "Board"; the base is design "Checkbox grid".

## Success Criteria

- **SC-001** Every grant change is reachable by keyboard alone in both designs.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The application owns saving and auditing; the components only report the new grants.
- Permission ids are opaque strings chosen by the application.
