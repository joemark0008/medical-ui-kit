// In a consumer project `@/components/appointment-card` is the installed `appointment-card`
// registry item. Here it points at the registry source so items that build on it
// (appointment-card-row), the docs site and tests use the shipped code.
export * from '@registry/medkit/appointment-card/appointment-card'
