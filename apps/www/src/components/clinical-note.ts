// In a consumer project `@/components/clinical-note` is the installed `clinical-note` registry
// item. Here it points at the registry source so items that build on it
// (clinical-note-compact), the docs site and tests use the shipped code.
export * from '@registry/medkit/clinical-note/clinical-note'
