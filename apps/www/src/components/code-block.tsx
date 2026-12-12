import { Suspense, lazy, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Monaco is a few MB: load it only when a code block actually renders.
const CodeViewer = lazy(() =>
  import('@/components/code-viewer').then((m) => ({ default: m.CodeViewer })),
)

export interface CodeBlockProps {
  code: string
  language?: string
  className?: string
}

/** Snippets up to this many lines render as plain text; Monaco is for real code. */
const PLAIN_MAX_LINES = 2

export function CodeBlock({ code, language, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)
  const plain = code.split('\n').length <= PLAIN_MAX_LINES

  async function copy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className={cn('bg-card relative overflow-hidden rounded-xl border', className)}>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="absolute top-2 right-2 z-10"
        onClick={copy}
        aria-label={copied ? 'Copied' : 'Copy code'}
      >
        {copied ? <Check /> : <Copy />}
      </Button>
      {plain ? (
        <pre className="overflow-x-auto px-4 py-3.5 pr-12 font-mono text-sm leading-5">
          <code data-language={language}>{code}</code>
        </pre>
      ) : (
        <Suspense
          fallback={
            <pre className="overflow-x-auto p-4 pr-12 font-mono text-sm leading-5">
              <code data-language={language}>{code}</code>
            </pre>
          }
        >
          <CodeViewer code={code} language={language} />
        </Suspense>
      )}
    </div>
  )
}
