// In a consumer project `@/components/insurance-card` is the installed `insurance-card` registry
// item. Here it points at the registry source so items that build on it
// (insurance-card-member), the docs site and tests use the shipped code.
export * from '@registry/medkit/insurance-card/insurance-card'
