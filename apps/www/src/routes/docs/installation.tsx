import { createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { site } from '@/site'

export const Route = createFileRoute('/docs/installation')({ component: Installation })

function Installation() {
  return (
    <article className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Installation</h1>
        <p className="text-muted-foreground">
          MedKit is a shadcn registry. You need a React project with shadcn/ui and Tailwind CSS 4
          already set up (<code>npx shadcn@latest init</code>).
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">1. Register the {site.namespace} namespace</h2>
        <p>
          Add the registry to <code>components.json</code>:
        </p>
        <CodeBlock
          language="json"
          code={JSON.stringify({ registries: { [site.namespace]: site.registryUrl } }, null, 2)}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">2. Add the theme tokens</h2>
        <p>
          Once per project. It adds the clinical status colours (<code>medkit-normal</code>,{' '}
          <code>medkit-abnormal</code>, <code>medkit-critical</code>) to your CSS.
        </p>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/medkit-theme`} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">3. Add components</h2>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/patient-banner`} />
        <p>
          Dependencies are installed with it: the shadcn primitives it builds on and the shared{' '}
          <code>medkit-utils</code> helpers (<code>@/lib/medkit</code>). The component lands in{' '}
          <code>@/components/</code>; edit it there.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Without the namespace</h2>
        <p>Any item can also be added by its full URL:</p>
        <CodeBlock
          language="sh"
          code={`npx shadcn@latest add ${site.registryUrl.replace('{name}', 'patient-banner')}`}
        />
      </section>
    </article>
  )
}
