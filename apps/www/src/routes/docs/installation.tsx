import { createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { site } from '@/site'

export const Route = createFileRoute('/docs/installation')({ component: Installation })

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="flex gap-4">
      <span className="bg-primary text-primary-foreground mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg text-sm font-semibold">
        {n}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <h2 className="type-title">{title}</h2>
        {children}
      </div>
    </section>
  )
}

function Installation() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-10">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">Installation</h1>
        <p className="text-muted-foreground">
          MedKit is a shadcn registry. You need a React project with shadcn/ui and Tailwind CSS 4
          already set up (<code className="font-mono">npx shadcn@latest init</code>). Radix, Base UI
          and UI SDK bases all work: the CLI installs your base's variant of each primitive.
        </p>
      </header>

      <Step n={1} title={`Register the ${site.namespace} namespace`}>
        <p className="text-sm">
          Add the registry to <code className="font-mono">components.json</code>:
        </p>
        <CodeBlock
          language="json"
          code={JSON.stringify({ registries: { [site.namespace]: site.registryUrl } }, null, 2)}
        />
      </Step>

      <Step n={2} title="Add the theme tokens">
        <p className="text-sm">
          Once per project. It adds the clinical status colours (
          <code className="font-mono">medkit-normal</code>,{' '}
          <code className="font-mono">medkit-abnormal</code>,{' '}
          <code className="font-mono">medkit-critical</code> and their soft tints) to your CSS.
        </p>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/medkit-theme`} />
      </Step>

      <Step n={3} title="Add components">
        <CodeBlock
          language="sh"
          code={`npx shadcn@latest add ${site.namespace}/patient-banner ${site.namespace}/vitals-card`}
        />
        <p className="text-sm">
          Dependencies come with it: the shadcn primitives it builds on and the shared{' '}
          <code className="font-mono">medkit-utils</code> helpers (
          <code className="font-mono">@/lib/medkit</code>). The component lands in{' '}
          <code className="font-mono">@/components/</code>; edit it there.
        </p>
      </Step>

      <Step n={4} title="Without the namespace">
        <p className="text-sm">Any item can also be added by its full URL:</p>
        <CodeBlock
          language="sh"
          code={`npx shadcn@latest add ${site.registryUrl.replace('{name}', 'patient-banner')}`}
        />
      </Step>
    </article>
  )
}
