// In a consumer project `@/components/doctor-card-row` is the installed `doctor-card-row`
// registry item. Here it points at the registry source so items that build on it
// (doctor-directory-sidebar), the docs site and tests use the shipped code.
export * from '@registry/medkit/doctor-card-row/doctor-card-row'
