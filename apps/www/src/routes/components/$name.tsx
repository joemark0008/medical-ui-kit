import { createFileRoute, notFound } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { ComponentPreview } from '@/components/component-preview'
import { Badge } from '@/components/ui/badge'
import { findDocsItem } from '@/docs/registry'
import { site } from '@/site'

export const Route = createFileRoute('/components/$name')({
  loader: ({ params }) => {
    if (!findDocsItem(params.name)) throw notFound()
  },
  component: ComponentPage,
})

function ComponentPage() {
  const { name } = Route.useParams()
  const item = findDocsItem(name)
  if (!item) return null
  const Demo = item.demo

  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight">{item.title}</h1>
          <Badge variant="outline">{item.type}</Badge>
        </div>
        <p className="text-muted-foreground">{item.description}</p>
      </header>

      <ComponentPreview source={item.source} demoSource={item.demoSource}>
        <Demo />
      </ComponentPreview>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Install</h2>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/${item.name}`} />
        {item.dependsOn.length > 0 ? (
          <p className="text-muted-foreground text-sm">
            Also installs: {item.dependsOn.join(', ')}.
          </p>
        ) : null}
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Usage</h2>
        <CodeBlock language="tsx" code={item.usage} />
      </section>

      {item.props.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Props</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left">
                <tr>
                  <th className="px-3 py-2 font-medium">Prop</th>
                  <th className="px-3 py-2 font-medium">Type</th>
                  <th className="px-3 py-2 font-medium">Description</th>
                </tr>
              </thead>
              <tbody>
                {item.props.map((prop) => (
                  <tr key={prop.name} className="border-t">
                    <td className="px-3 py-2 font-mono">
                      {prop.name}
                      {prop.required ? <span className="text-destructive">*</span> : null}
                    </td>
                    <td className="text-muted-foreground px-3 py-2 font-mono text-xs">
                      {prop.type}
                    </td>
                    <td className="px-3 py-2">{prop.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
    </article>
  )
}
