// In a consumer project `@/components/vitals-chart` is the installed `vitals-chart` registry
// item. Here it points at the registry source so items that build on it
// (vitals-chart-compact), the docs site and tests use the shipped code.
export * from '@registry/medkit/vitals-chart/vitals-chart'
