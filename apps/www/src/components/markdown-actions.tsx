import { useState } from 'react'
import { Check, Copy, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { itemPagePath } from '@/docs/llm-docs'

/**
 * "Copy as Markdown" and "Open Markdown" for a component page: the same text an AI agent
 * gets from /docs/<name>.md, built on demand so the page bundle stays small.
 */
export function MarkdownActions({ name }: { name: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    const { itemPageMarkdown } = await import('@/docs/llm-docs-build')
    const markdown = itemPageMarkdown(name)
    if (!markdown) return
    await navigator.clipboard.writeText(markdown)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex items-center gap-1.5">
      <Button type="button" variant="outline" size="sm" onClick={copy} aria-live="polite">
        {copied ? (
          <Check aria-hidden="true" data-icon="inline-start" />
        ) : (
          <Copy aria-hidden="true" data-icon="inline-start" />
        )}
        {copied ? 'Copied' : 'Copy as Markdown'}
      </Button>
      <Button variant="outline" size="sm" asChild>
        <a href={itemPagePath(name)} target="_blank" rel="noreferrer">
          <FileText aria-hidden="true" data-icon="inline-start" />
          Open Markdown
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Button>
    </div>
  )
}
