import type { ReactNode } from 'react'
import { CodeBlock } from '@/components/code-block'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export interface ComponentPreviewProps {
  children: ReactNode
  /** Source of the registry item itself. */
  source: string
  /** Source of the demo shown in the preview tab. */
  demoSource: string
}

export function ComponentPreview({ children, source, demoSource }: ComponentPreviewProps) {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="demo">Demo code</TabsTrigger>
        <TabsTrigger value="source">Component source</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">
        <div className="rounded-xl border p-6">{children}</div>
      </TabsContent>
      <TabsContent value="demo">
        <CodeBlock language="tsx" code={demoSource} className="max-h-[32rem] overflow-y-auto" />
      </TabsContent>
      <TabsContent value="source">
        <CodeBlock language="tsx" code={source} className="max-h-[32rem] overflow-y-auto" />
      </TabsContent>
    </Tabs>
  )
}
