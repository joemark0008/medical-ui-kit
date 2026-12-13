import { fileURLToPath } from 'node:url'
import { defineConfig } from 'tsdown'

const www = (p: string) => fileURLToPath(new URL(`../../apps/www/${p}`, import.meta.url))

// Bundles the registry sources (apps/www/registry) with the docs app's shadcn primitives into
// one ESM module. The same files back the shadcn registry, so the two distributions never drift.
export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  sourcemap: true,
  clean: true,
  // The primitives carry 'use client' for Next.js consumers; rolldown drops it, so hoist it.
  banner: "'use client';",
  logLevel: 'error',
  alias: {
    '@': www('src'),
    '@registry': www('registry'),
  },
  external: [
    /^react($|\/)/,
    /^react-dom($|\/)/,
    'radix-ui',
    /^radix-ui\//,
    'lucide-react',
    'class-variance-authority',
    'cmdk',
    'input-otp',
    'cn',
    'recharts',
  ],
})
