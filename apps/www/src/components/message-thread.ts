// In a consumer project `@/components/message-thread` is the installed `message-thread` registry
// item. Here it points at the registry source so items that build on it
// (message-thread-compact), the docs site and tests use the shipped code.
export * from '@registry/medkit/message-thread/message-thread'
