// In a consumer project `@/components/encounter-timeline` is the installed `encounter-timeline`
// registry item. Here it points at the registry source so items that build on it
// (encounter-timeline-table), the docs site and tests use the shipped code.
export * from '@registry/medkit/encounter-timeline/encounter-timeline'
