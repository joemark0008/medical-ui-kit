import { Link, createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { MarkdownActions } from '@/components/markdown-actions'
import { ComponentPreview } from '@/components/component-preview'
import { Badge } from '@/components/ui/badge'
import { designFamily, docsCategories, findDocsItem } from '@/docs/registry'
import { cn } from 'cn'
import { site } from '@/site'

/**
 * One page per component. Its other designs are on the same page, picked with
 * `?design=<name>`; a design's own URL (`/components/patient-table-cards`) redirects there.
 */
export const Route = createFileRoute('/components/$name')({
  validateSearch: (search: Record<string, unknown>): { design?: string } =>
    typeof search.design === 'string' ? { design: search.design } : {},
  beforeLoad: ({ params }) => {
    const item = findDocsItem(params.name)
    if (!item) throw notFound()
    if (item.designOf)
      throw redirect({
        to: '/components/$name',
        params: { name: item.designOf },
        search: { design: item.name },
        replace: true,
      })
  },
  component: ComponentPage,
})

function ComponentPage() {
  const { name } = Route.useParams()
  const { design } = Route.useSearch()
  const base = findDocsItem(name)
  if (!base) return null
  const family = designFamily(base.name)
  const item = family.find((member) => member.name === design) ?? base
  const category = docsCategories.find((c) => c.id === item.category)

  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">
          {category?.title ?? 'Component'} · {item.type}
        </p>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h1 className="type-display">{base.title}</h1>
          <MarkdownActions name={item.name} />
        </div>
        <p className="text-muted-foreground max-w-prose">{item.description}</p>
        {family.length > 1 ? (
          <nav aria-label="Designs" className="mt-2 flex flex-wrap items-center gap-2">
            <span className="type-eyebrow">Designs</span>
            <ul className="flex flex-wrap gap-1">
              {family.map((member) => {
                const current = member.name === item.name
                return (
                  <li key={member.name}>
                    <Link
                      to="/components/$name"
                      params={{ name: base.name }}
                      search={{ design: member.name === base.name ? undefined : member.name }}
                      activeOptions={{ includeSearch: true, explicitUndefined: true }}
                      replace
                      resetScroll={false}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:ring-ring/50 rounded-lg border px-2.5 py-1 text-sm transition-colors focus-visible:ring-[3px] focus-visible:outline-none',
                        current && 'bg-accent text-accent-foreground border-primary',
                      )}
                    >
                      {member.design ?? member.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        ) : null}
      </header>

      <ComponentPreview
        name={item.name}
        title={item.title}
        source={item.source}
        sourceLanguage={item.type === 'theme' ? 'css' : 'tsx'}
        demoSource={item.demoSource}
        height={item.previewHeight}
      />

      <section className="flex flex-col gap-3">
        <h2 className="type-eyebrow">Install</h2>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/${item.name}`} />
        {item.dependsOn.length > 0 ? (
          <p className="text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm">
            Also installs
            {item.dependsOn.map((dep) => (
              <Badge key={dep} variant="secondary" className="font-mono">
                {dep}
              </Badge>
            ))}
          </p>
        ) : null}
        {item.type === 'theme' ? (
          <p className="text-muted-foreground text-sm">
            Or from npm:{' '}
            <code className="font-mono">
              {site.npmPackage}/{item.exportName}
            </code>
            . Status colours are not part of a theme; they stay those of{' '}
            <code className="font-mono">medkit-theme</code>. See{' '}
            <Link to="/docs/theming">Theming</Link>.
          </p>
        ) : (
          <p className="text-muted-foreground text-sm">
            Or from npm:{' '}
            <code className="font-mono">
              import {'{ '}
              {item.exportName}
              {' }'} from '{site.npmPackage}'
            </code>
            . See <Link to="/docs/installation">Installation</Link>.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="type-eyebrow">Usage</h2>
        <CodeBlock language={item.type === 'theme' ? 'css' : 'tsx'} code={item.usage} />
      </section>

      {item.props.length > 0 ? (
        <section className="flex flex-col gap-3">
          <h2 className="type-eyebrow">Props</h2>
          <div className="bg-card overflow-x-auto rounded-xl border">
            <table className="w-full text-sm">
              <thead>
                <tr className="type-eyebrow border-b text-left">
                  <th className="px-3 py-2.5">Prop</th>
                  <th className="px-3 py-2.5">Type</th>
                  <th className="px-3 py-2.5">Description</th>
                </tr>
              </thead>
              <tbody>
                {item.props.map((prop) => (
                  <tr key={prop.name} className="border-b last:border-b-0">
                    <td className="px-3 py-2.5 font-mono whitespace-nowrap">
                      {prop.name}
                      {prop.required ? <span className="text-medkit-critical"> *</span> : null}
                    </td>
                    <td className="text-muted-foreground px-3 py-2.5 font-mono text-xs">
                      {prop.type}
                    </td>
                    <td className="px-3 py-2.5">{prop.description}</td>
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
