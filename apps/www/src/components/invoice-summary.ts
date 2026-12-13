// In a consumer project `@/components/invoice-summary` is the installed `invoice-summary`
// registry item. Here it points at the registry source so items that build on it
// (invoice-summary-receipt), the docs site and tests use the shipped code.
export * from '@registry/medkit/invoice-summary/invoice-summary'
