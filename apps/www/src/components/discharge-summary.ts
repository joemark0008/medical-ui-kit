// In a consumer project `@/components/discharge-summary` is the installed `discharge-summary`
// registry item. Here it points at the registry source so items that build on it
// (discharge-summary-patient), the docs site and tests use the shipped code.
export * from '@registry/medkit/discharge-summary/discharge-summary'
