/**
 * Markdown views of the docs for AI coding agents: an llms.txt index, one page per item, one
 * file with everything, and a skill file for the consumer project. Pure: inputs in, text out.
 */

export interface LlmDocsSite {
  name: string
  namespace: string
  url: string
  registryUrl: string
  npmPackage: string
  github: string
}

export interface LlmDocsProp {
  name: string
  type: string
  description: string
  required?: boolean
}

/** The subset of the docs manifest entry the Markdown needs. */
export interface LlmDocsItem {
  name: string
  exportName: string
  title: string
  type: 'component' | 'lib' | 'theme'
  category: string
  description: string
  dependsOn: string[]
  usage: string
  props: LlmDocsProp[]
  source: string
  designOf?: string
  design?: string
}

export interface LlmDocsCategory {
  id: string
  title: string
}

export interface LlmDocsInput {
  site: LlmDocsSite
  categories: LlmDocsCategory[]
  items: LlmDocsItem[]
  /** `registry/medkit/lib/medkit.ts` as text: the record types the props refer to. */
  medkitSource: string
  /** The hand-written guide with `{{placeholders}}`. */
  guide: string
}

export interface GeneratedFile {
  /** Relative to `apps/www`. */
  path: string
  content: string
}

/** `{{url}}`, `{{npmPackage}}`, `{{registryUrl}}`, `{{itemUrlExample}}` filled in. */
export function fillGuide(guide: string, site: LlmDocsSite): string {
  const values: Record<string, string> = {
    url: site.url,
    npmPackage: site.npmPackage,
    registryUrl: site.registryUrl,
    namespace: site.namespace,
    itemUrlExample: site.registryUrl.replace('{name}', 'patient-banner'),
  }
  return guide.replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match)
}

/**
 * Every exported `interface`, `type` and `const` declaration of a TypeScript source with the
 * doc comment above it, keyed by name. Functions are left out: agents need the data shapes.
 */
export function typeDeclarations(source: string): Map<string, string> {
  const out = new Map<string, string>()
  const lines = source.split('\n')
  let i = 0
  while (i < lines.length) {
    const line = lines[i]!
    const head = /^export (?:interface|type|const) (\w+)/.exec(line)
    if (!head) {
      i++
      continue
    }
    // Take the doc comment immediately above.
    let start = i
    while (start > 0 && /^\s*(\/\*\*|\*|\*\/)/.test(lines[start - 1]!)) start--
    // A declaration ends at the first line that closes it at column 0, or the first blank line.
    let end = i
    const opensBlock = /[{([]\s*$/.test(line) || /=\s*$/.test(line)
    if (opensBlock) {
      while (end < lines.length - 1 && !/^[}\])]/.test(lines[end]!) && lines[end] !== '') end++
      if (/^[}\])]/.test(lines[end]!)) {
        /* closing line included */
      } else end--
    } else {
      while (
        end < lines.length - 1 &&
        lines[end + 1] !== '' &&
        !/^(export|\/\/|\/\*)/.test(lines[end + 1]!)
      ) {
        end++
      }
    }
    const text = lines.slice(start, end + 1).join('\n')
    if (!/^export const \w+\s*=\s*(?:\(|async|function)/.test(line)) out.set(head[1]!, text)
    i = end + 1
  }
  return out
}

/** The declarations named in `text`, plus the ones those refer to, in first-seen order. */
export function referencedTypes(text: string, declarations: Map<string, string>): string[] {
  const found: string[] = []
  const queue = Array.from(text.matchAll(/\b([A-Z]\w+)\b/g), (m) => m[1]!)
  while (queue.length > 0) {
    const name = queue.shift()!
    if (found.includes(name) || !declarations.has(name)) continue
    found.push(name)
    for (const m of declarations.get(name)!.matchAll(/\b([A-Z]\w+)\b/g)) {
      if (!found.includes(m[1]!)) queue.push(m[1]!)
    }
  }
  return found
}

function fence(code: string, language: string): string {
  const ticks = code.includes('```') ? '````' : '```'
  return `${ticks}${language}\n${code.replace(/\s+$/, '')}\n${ticks}`
}

function escapeCell(text: string): string {
  return text.replace(/\|/g, '\\|').replace(/\n/g, ' ')
}

export function itemPagePath(name: string): string {
  return `/docs/${name}.md`
}

export function installCommand(site: LlmDocsSite, name: string): string {
  return `npx shadcn@latest add ${site.namespace}/${name}`
}

/** One item as a Markdown page. `withSource` appends the item's full source. */
export function itemMarkdown(
  item: LlmDocsItem,
  input: Pick<LlmDocsInput, 'site' | 'categories' | 'items' | 'medkitSource'>,
  options: { withSource?: boolean; declarations?: Map<string, string> } = {},
): string {
  const { site } = input
  const withSource = options.withSource ?? true
  const declarations = options.declarations ?? typeDeclarations(input.medkitSource)
  const category = input.categories.find((c) => c.id === item.category)?.title ?? item.category
  const root = item.designOf ?? item.name
  const family = input.items.filter((i) => i.name === root || i.designOf === root)
  const lines: string[] = []
  lines.push(`# ${item.title}`, '', `> ${item.description}`, '')
  lines.push(`- Category: ${category} (${item.type})`)
  if (item.type === 'theme') {
    lines.push(
      `- Install: \`${installCommand(site, item.name)}\` (a whole palette; replaces the default tokens)`,
    )
    lines.push(
      `- npm: \`@import '${site.npmPackage}/themes/${item.name.replace(/^theme-/, '')}.css'\``,
    )
  } else {
    lines.push(
      `- Install: \`${installCommand(site, item.name)}\` → \`@/components/${item.name}.tsx\``,
    )
    lines.push(`- npm: \`import { ${item.exportName} } from '${site.npmPackage}'\``)
  }
  if (item.dependsOn.length > 0) lines.push(`- Also installs: ${item.dependsOn.join(', ')}`)
  lines.push(`- Registry JSON: ${site.registryUrl.replace('{name}', item.name)}`)
  lines.push(
    `- Docs page: ${site.url}/components/${root}${item.designOf ? `?design=${item.name}` : ''}`,
  )
  if (family.length > 1) {
    lines.push(
      `- Designs of the same data: ${family
        .map((d) => `${d.name}${d.design ? ` (${d.design})` : ''}`)
        .join(', ')} — swap the import, keep the data`,
    )
  }
  lines.push('')
  lines.push('## Usage', '', fence(item.usage, item.type === 'theme' ? 'css' : 'tsx'), '')
  if (item.props.length > 0) {
    lines.push('## Props', '', '| Prop | Type | Description |', '| --- | --- | --- |')
    for (const prop of item.props) {
      lines.push(
        `| \`${prop.name}\`${prop.required ? ' (required)' : ''} | \`${escapeCell(prop.type)}\` | ${escapeCell(prop.description)} |`,
      )
    }
    lines.push('')
    const propText =
      item.props.map((p) => `${p.type} ${p.description}`).join(' ') + ' ' + item.usage
    const records = referencedTypes(propText, declarations)
    if (records.length > 0) {
      lines.push(
        '## Records (from `@/lib/medkit`)',
        '',
        fence(records.map((name) => declarations.get(name)!).join('\n\n'), 'ts'),
        '',
      )
    }
  }
  if (withSource) {
    lines.push(
      `## Source (\`${item.name}.${item.type === 'theme' ? 'css' : 'tsx'}\`)`,
      '',
      fence(item.source, item.type === 'theme' ? 'css' : 'tsx'),
      '',
    )
  }
  return lines.join('\n')
}

function itemsByCategory(input: Pick<LlmDocsInput, 'categories' | 'items'>) {
  return input.categories
    .map((category) => ({
      category,
      items: input.items.filter((item) => item.category === category.id),
    }))
    .filter((group) => group.items.length > 0)
}

/** The llms.txt index: a line per item with a link to its Markdown page. */
export function llmsIndex(input: LlmDocsInput): string {
  const { site } = input
  const lines: string[] = []
  lines.push(`# ${site.name}`, '')
  lines.push(
    `> Open-source medical UI components for React on shadcn/ui and Tailwind CSS 4: clinical chart components, an app shell, website blocks for clinic sites and theme presets. Distributed as the \`${site.namespace}\` shadcn registry (\`${installCommand(site, '<item>')}\`) and as the \`${site.npmPackage}\` npm package. ${input.items.length} items.`,
    '',
  )
  lines.push('## Start here', '')
  lines.push(
    `- [Guide](${site.url}/docs/guide.md): setup, conventions, recipes for a clinic site and a clinical app`,
  )
  lines.push(
    `- [Everything in one file](${site.url}/llms-full.txt): the guide, every record type and every item`,
  )
  lines.push(
    `- [Agent skill](${site.url}/docs/agent-skill.md): install with \`${installCommand(site, 'agent-skill')}\``,
  )
  lines.push(`- [Source on GitHub](${site.github})`)
  lines.push('')
  for (const group of itemsByCategory(input)) {
    lines.push(`## ${group.category.title}`, '')
    for (const item of group.items) {
      lines.push(`- [${item.title}](${site.url}${itemPagePath(item.name)}): ${item.description}`)
    }
    lines.push('')
  }
  return lines.join('\n')
}

/** Everything in one file: guide, shared records, every item page without its source. */
export function llmsFull(input: LlmDocsInput): string {
  const declarations = typeDeclarations(input.medkitSource)
  const parts: string[] = []
  parts.push(fillGuide(input.guide, input.site))
  parts.push(
    '# Shared records (`@/lib/medkit`, item `medkit-utils`)',
    '',
    fence(Array.from(declarations.values()).join('\n\n'), 'ts'),
  )
  for (const group of itemsByCategory(input)) {
    parts.push(`# ${group.category.title}`)
    for (const item of group.items) {
      parts.push(itemMarkdown(item, input, { withSource: false, declarations }))
    }
  }
  return parts.join('\n\n') + '\n'
}

/** The consumer-project skill: the guide plus a catalog, with where to fetch details. */
export function agentSkill(input: LlmDocsInput): string {
  const { site } = input
  const lines: string[] = []
  lines.push(
    '---',
    'name: medkit',
    `description: Build medical web apps and clinic websites with MedKit (${site.namespace} shadcn registry / ${site.npmPackage}): which item to use, how to install it, the records it takes and the conventions (variant, dense, status words, fictional data). Use whenever the task mentions MedKit, ${site.namespace}, a patient chart, vitals, medications, labs, a clinic or hospital website, or a medical dashboard.`,
    '---',
    '',
  )
  lines.push(fillGuide(input.guide, site).replace(/^# .*\n/, '## How MedKit works\n'))
  lines.push('', '## Catalog', '')
  lines.push(
    `Fetch \`${site.url}/docs/<item>.md\` for props, the record types and the source before using an item.`,
    '',
  )
  for (const group of itemsByCategory(input)) {
    lines.push(`### ${group.category.title}`, '')
    for (const item of group.items) {
      const designs = item.designOf ? ` Design of \`${item.designOf}\`.` : ''
      lines.push(`- \`${item.name}\` (\`${item.exportName}\`): ${item.description}${designs}`)
    }
    lines.push('')
  }
  lines.push('## Working rules', '')
  lines.push(
    '- Install with `npx shadcn@latest add @medkit/<item>` (or import from the npm package); never copy source from the docs by hand.',
    '- Shape data as the `@/lib/medkit` records; pass `variant` and `dense` for looks; keep status words and accessibility attributes when editing.',
    '- Demo and seed data must be fictional. Never put real patient data in the repository.',
    '- Components are presentation only: reference ranges and flags are defaults the application must validate.',
    '',
  )
  return lines.join('\n')
}

/** Every generated file. */
export function buildLlmDocs(input: LlmDocsInput): GeneratedFile[] {
  const declarations = typeDeclarations(input.medkitSource)
  const skill = agentSkill(input)
  const files: GeneratedFile[] = [
    { path: 'public/llms.txt', content: llmsIndex(input) },
    { path: 'public/llms-full.txt', content: llmsFull(input) },
    { path: 'public/docs/guide.md', content: fillGuide(input.guide, input.site) },
    { path: 'public/docs/agent-skill.md', content: skill },
    { path: 'registry/medkit/agent-skill/SKILL.md', content: skill },
  ]
  for (const item of input.items) {
    files.push({
      path: `public${itemPagePath(item.name)}`,
      content: itemMarkdown(item, input, { withSource: true, declarations }) + '\n',
    })
  }
  return files
}
