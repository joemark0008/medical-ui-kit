// In a consumer project `@/components/appointment-request` is the installed `appointment-request`
// registry item. Here it points at the registry source so items that build on it
// (appointment-request-steps), the docs site and tests use the shipped code.
export * from '@registry/medkit/appointment-request/appointment-request'
