// In a consumer project `@/components/triage-badge` is the installed `triage-badge` registry
// item. Here it points at the registry source so items that build on it (appointment-card), the
// docs site and tests use the shipped code.
export * from '@registry/medkit/triage-badge/triage-badge'
