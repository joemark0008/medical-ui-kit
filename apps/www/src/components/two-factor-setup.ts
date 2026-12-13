// In a consumer project `@/components/two-factor-setup` is the installed `two-factor-setup`
// registry item. Here it points at the registry source so items that build on it
// (two-factor-setup-wizard), the docs site and tests use the shipped code.
export * from '@registry/medkit/two-factor-setup/two-factor-setup'
