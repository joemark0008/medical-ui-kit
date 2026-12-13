// In a consumer project `@/components/questionnaire` is the installed `questionnaire` registry
// item. Here it points at the registry source so items that build on it
// (questionnaire-stepper), the docs site and tests use the shipped code.
export * from '@registry/medkit/questionnaire/questionnaire'
