#!/usr/bin/env node
// Copies the MedKit items a starter template uses from the registry sources into the template,
// exactly as `npx shadcn add @medkit/<item>` would, so each template is a standalone project
// that owns its component code and never drifts from the registry.
//
//   node scripts/sync-templates.mjs            sync every templates/*/medkit.json
//   node scripts/sync-templates.mjs --check    exit 1 when a synced file differs (CI)
//   node scripts/sync-templates.mjs <name>     sync one template
//
// templates/<name>/medkit.json: { "items": ["dashboard-shell", "patient-table", ...] }
// MedKit items land in src/components/<item>.tsx, shadcn primitives in src/components/ui/,
// medkit-utils in src/lib/medkit.ts, the theme tokens in src/styles/.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const www = join(root, 'apps/www')
const registry = JSON.parse(readFileSync(join(www, 'registry.json'), 'utf8'))
const byName = new Map(registry.items.map((item) => [item.name, item]))

const args = process.argv.slice(2)
const check = args.includes('--check')
const only = args.filter((a) => !a.startsWith('--'))
const templatesDir = join(root, 'templates')
const names = only.length
  ? only
  : readdirSync(templatesDir, { withFileTypes: true })
      .filter((d) => d.isDirectory() && existsSync(join(templatesDir, d.name, 'medkit.json')))
      .map((d) => d.name)

/** Items (MedKit and primitives) a template needs, dependencies included, in a stable order. */
function resolveItems(requested) {
  const medkit = new Set()
  const primitives = new Set()
  const visit = (name) => {
    if (medkit.has(name)) return
    const item = byName.get(name)
    if (!item) throw new Error(`unknown registry item "${name}"`)
    medkit.add(name)
    for (const dep of item.registryDependencies ?? []) {
      if (dep.startsWith('@medkit/')) visit(dep.slice('@medkit/'.length))
      else primitives.add(dep)
    }
  }
  for (const name of requested) visit(name)
  // The skeleton's theme toggle needs these whatever the template installs.
  primitives.add('button')
  primitives.add('dropdown-menu')
  // The sidebar primitive brings its hook and the primitives it imports.
  const uiImports = (file) =>
    [...readFileSync(file, 'utf8').matchAll(/from '@\/components\/ui\/([a-z-]+)'/g)].map(
      (m) => m[1],
    )
  let grew = true
  while (grew) {
    grew = false
    for (const p of [...primitives]) {
      for (const dep of uiImports(join(www, 'src/components/ui', `${p}.tsx`))) {
        if (!primitives.has(dep)) {
          primitives.add(dep)
          grew = true
        }
      }
    }
  }
  return { medkit: [...medkit].sort(), primitives: [...primitives].sort() }
}

/** [target path relative to the template, source path] for every synced file. */
function filesFor(requested) {
  const { medkit, primitives } = resolveItems(requested)
  const files = []
  for (const name of medkit) {
    const item = byName.get(name)
    if (item.type === 'registry:component') {
      for (const f of item.files) files.push([`src/components/${name}.tsx`, join(www, f.path)])
    } else if (item.type === 'registry:lib') {
      files.push(['src/lib/medkit.ts', join(www, item.files[0].path)])
    }
    // registry:theme items are covered by the token stylesheets below.
  }
  for (const p of primitives) {
    files.push([`src/components/ui/${p}.tsx`, join(www, 'src/components/ui', `${p}.tsx`)])
  }
  if (primitives.includes('sidebar')) {
    files.push(['src/hooks/use-mobile.ts', join(www, 'src/hooks/use-mobile.ts')])
  }
  files.push(['src/lib/utils.ts', join(www, 'src/lib/utils.ts')])
  files.push(['src/styles/tokens.css', join(www, 'src/styles/tokens.css')])
  files.push(['src/styles/theme.css', join(www, 'src/styles/theme.css')])
  return files
}

let changed = 0
for (const name of names) {
  const dir = join(templatesDir, name)
  const manifest = JSON.parse(readFileSync(join(dir, 'medkit.json'), 'utf8'))
  const files = filesFor(manifest.items)
  for (const [target, source] of files) {
    const content = readFileSync(source, 'utf8')
    const dest = join(dir, target)
    const current = existsSync(dest) ? readFileSync(dest, 'utf8') : null
    if (current === content) continue
    changed++
    if (check) {
      console.error(`${name}/${target} is out of date (run: npm run templates:sync)`)
      continue
    }
    mkdirSync(dirname(dest), { recursive: true })
    writeFileSync(dest, content)
  }
  console.log(`${name}: ${files.length} synced files`)
}
if (check && changed) process.exit(1)
