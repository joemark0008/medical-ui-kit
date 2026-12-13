// Mock network latency for the operations in `src/feature/*/operations.ts`. Delete with the rest
// of `src/data/` once the operations call a real backend.
export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
export const LATENCY = 150
