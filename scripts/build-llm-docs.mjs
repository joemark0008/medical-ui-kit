// Writes the Markdown docs for AI agents (llms.txt, llms-full.txt, docs/<item>.md, the agent
// skill) from the docs manifest. The manifest imports React demos and `?raw` sources, so it is
// loaded through Vite's SSR module loader rather than plain Node.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../apps/www')
const server = await createServer({
  root,
  configFile: resolve(root, 'vite.config.ts'),
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, hmr: false, watch: null },
})
try {
  const mod = await server.ssrLoadModule('/src/docs/llm-docs-build.ts')
  const files = mod.generateLlmDocs()
  for (const file of files) {
    const target = resolve(root, file.path)
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, file.content)
  }
  console.log(`llm docs: ${files.length} files written`)
} finally {
  await server.close()
}
