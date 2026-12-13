// In a consumer project `@/components/vitals-entry` is the installed `vitals-entry` registry
// item. Here it points at the registry source so items that build on it (vitals-entry-compact),
// the docs site and tests use the shipped code.
export * from '@registry/medkit/vitals-entry/vitals-entry'
