// In a consumer project `@/components/doctor-directory` is the installed `doctor-directory`
// registry item. Here it points at the registry source so items that build on it
// (doctor-directory-sidebar), the docs site and tests use the shipped code.
export * from '@registry/medkit/doctor-directory/doctor-directory'
