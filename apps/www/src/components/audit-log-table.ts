// In a consumer project `@/components/audit-log-table` is the installed `audit-log-table`
// registry item. Here it points at the registry source so items that build on it
// (audit-log-table-timeline), the docs site and tests use the shipped code.
export * from '@registry/medkit/audit-log-table/audit-log-table'
