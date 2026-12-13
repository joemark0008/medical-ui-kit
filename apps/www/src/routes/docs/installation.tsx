import { Link, createFileRoute } from '@tanstack/react-router'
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
        <p className="text-sm">
          To change the colours, fonts or corners of every component, see{' '}
          <Link to="/docs/theming" className="underline underline-offset-4">
            Theming
          </Link>
          .
        </p>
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

      <Step n={5} title="Working with an AI coding agent">
        <p className="text-sm">
          The docs are also published as Markdown for agents: an index at{' '}
          <code className="font-mono">/llms.txt</code>, one page per item and a skill you can
          install into the project. See{' '}
          <Link to="/docs/ai" className="underline underline-offset-4">
            AI tools
          </Link>
          .
        </p>
      </Step>

      <section className="flex flex-col gap-4 border-t pt-10">
        <div className="flex flex-col gap-2">
          <p className="type-eyebrow">Alternative</p>
          <h2 className="type-title">As an npm package</h2>
          <p className="text-muted-foreground text-sm">
            Prefer a dependency over owning the source? The same components ship as{' '}
            <a
              href={site.npmUrl}
              className="text-primary font-medium underline-offset-4 hover:underline"
            >
              {site.npmPackage}
            </a>
            , bundled from the registry sources on every release. React 19 is a peer dependency.
          </p>
        </div>
        <CodeBlock language="sh" code={`npm install ${site.npmPackage}`} />
        <p className="text-sm">
          Import the component styles once in your global CSS. They carry no reset and resolve
          colours through the shadcn tokens. <code className="font-mono">theme.css</code> is
          optional: skip it when your project already has a shadcn theme, and add the{' '}
          <code className="font-mono">medkit-theme</code> item instead.
        </p>
        <CodeBlock
          language="css"
          code={`@import '${site.npmPackage}/styles.css'; /* component utilities */
@import '${site.npmPackage}/theme.css'; /* optional default tokens */`}
        />
        <CodeBlock
          language="tsx"
          code={`import { PatientBanner, PatientTable, VitalsCard } from '${site.npmPackage}'`}
        />
        <p className="text-muted-foreground text-sm">
          The package brings its own copies of the shadcn primitives it needs, so it does not share
          your project's Button or Card. Use the registry when you want the components to match your
          own primitives or to edit them.
        </p>
      </section>
    </article>
  )
}
