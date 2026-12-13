import medkitSource from '@registry/medkit/lib/medkit.ts?raw'
import guide from '@/docs/llm-guide.md?raw'
import { buildLlmDocs, itemMarkdown, type LlmDocsInput } from '@/docs/llm-docs'
import { docsCategories, docsItems } from '@/docs/registry'
import { site } from '@/site'

/** The docs as the generator and the "Copy as Markdown" button see them. */
export function llmDocsInput(): LlmDocsInput {
  return {
    site,
    categories: docsCategories,
    items: docsItems.map((item) => ({
      name: item.name,
      exportName: item.exportName,
      title: item.title,
      type: item.type,
      category: item.category,
      description: item.description,
      dependsOn: item.dependsOn,
      usage: item.usage,
      props: item.props,
      source: item.source,
      designOf: item.designOf,
      design: item.design,
    })),
    medkitSource,
    guide,
  }
}

export function generateLlmDocs() {
  return buildLlmDocs(llmDocsInput())
}

/** The Markdown page of one item, as `/docs/<name>.md` serves it. */
export function itemPageMarkdown(name: string): string | undefined {
  const input = llmDocsInput()
  const item = input.items.find((candidate) => candidate.name === name)
  return item ? itemMarkdown(item, input) + '\n' : undefined
}
