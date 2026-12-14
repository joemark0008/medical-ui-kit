---
'@joemark0008/medkit': minor
---

permission-matrix: role permission editor as a checkbox grid. Permissions are rows grouped by module, roles are columns with a granted count, and a tri-state group row grants or revokes a whole module. Sensitive permissions carry a "Sensitive" badge; locked roles and readOnly show grants without changes. New records in medkit-utils: Permission, PermissionRole, PermissionGrants, with groupPermissions, hasPermissionGrant and setPermissionGrant. Default/plain/striped looks and dense.
