// In a consumer project `@/components/problem-list` is the installed `problem-list` registry
// item. Here it points at the registry source so items that build on it
// (problem-list-table), the docs site and tests use the shipped code.
export * from '@registry/medkit/problem-list/problem-list'
