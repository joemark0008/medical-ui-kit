import { Link, createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { site } from '@/site'

export const Route = createFileRoute('/docs/ai')({ component: AiTools })

const registryConfig = JSON.stringify(
  { registries: { [site.namespace]: site.registryUrl } },
  null,
  2,
)

const mcpConfig = JSON.stringify(
  { mcpServers: { shadcn: { command: 'npx', args: ['-y', 'shadcn@latest', 'mcp'] } } },
  null,
  2,
)

const rulesSnippet = `## UI components: MedKit

This project uses MedKit (${site.namespace} shadcn registry) for medical UI.
- Docs for agents: ${site.url}/llms.txt (index), ${site.url}/docs/<item>.md (one page per item), ${site.url}/llms-full.txt (everything).
- Add an item with \`npx shadcn@latest add ${site.namespace}/<item>\`; it lands in @/components and its records in @/lib/medkit.
- Shape data as the @/lib/medkit records; use the \`variant\` and \`dense\` props for looks; keep status words and accessibility attributes.
- Demo and seed data must be fictional. Never real patient data.`

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="flex scroll-mt-20 flex-col gap-4">
      <h2 className="type-title">
        <a href={`#${id}`} className="hover:underline underline-offset-4">
          {title}
        </a>
      </h2>
      {children}
    </section>
  )
}

function AiTools() {
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-12">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">AI tools</h1>
        <p className="text-muted-foreground">
          This site is a React app, so a fetcher sees an empty page. Everything on it is also
          published as plain Markdown for Claude Code, Cursor, Codex and any other agent: an index,
          one page per item with its props, record types and source, one file with everything, and a
          skill you can install into your project.
        </p>
      </header>

      <Section id="markdown" title="The docs as Markdown">
        <ul className="flex flex-col gap-2 text-sm">
          <li>
            <a href="/llms.txt" className="font-mono underline underline-offset-4">
              /llms.txt
            </a>
            : the index, one line per item with a link to its page. Paste this URL into a chat or a
            rules file.
          </li>
          <li>
            <a href="/docs/guide.md" className="font-mono underline underline-offset-4">
              /docs/guide.md
            </a>
            : setup, conventions and recipes for a clinic website and a clinical app.
          </li>
          <li>
            <a href="/docs/patient-banner.md" className="font-mono underline underline-offset-4">
              /docs/&lt;item&gt;.md
            </a>
            : one page per item (install, usage, props, the records it takes, source). Every
            component page has a Copy as Markdown button.
          </li>
          <li>
            <a href="/llms-full.txt" className="font-mono underline underline-offset-4">
              /llms-full.txt
            </a>
            : the guide, every record type and every item in one file, for tools that read one
            document.
          </li>
          <li>
            <a href="/r/patient-banner.json" className="font-mono underline underline-offset-4">
              /r/&lt;item&gt;.json
            </a>
            : the registry item as the shadcn CLI reads it.
          </li>
        </ul>
      </Section>

      <Section id="skill" title="Install the skill into your project">
        <p className="text-sm">
          One command adds <code className="font-mono">.claude/skills/medkit/SKILL.md</code>: how
          MedKit works, the full catalog and the working rules, generated from these docs. Claude
          Code loads it when a task mentions MedKit, a patient chart or a clinic site.
        </p>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/agent-skill`} />
        <p className="text-muted-foreground text-sm">
          Cursor and Codex: paste the same text from{' '}
          <a href="/docs/agent-skill.md" className="font-mono underline underline-offset-4">
            /docs/agent-skill.md
          </a>{' '}
          into <code className="font-mono">.cursor/rules/medkit.mdc</code> or{' '}
          <code className="font-mono">AGENTS.md</code>.
        </p>
      </Section>

      <Section id="setup" title="Let the agent install items">
        <p className="text-sm">
          Register the namespace in <code className="font-mono">components.json</code> so{' '}
          <code className="font-mono">npx shadcn@latest add {site.namespace}/&lt;item&gt;</code>{' '}
          works from the agent's terminal:
        </p>
        <CodeBlock language="json" code={registryConfig} />
        <p className="text-sm">
          With the shadcn MCP server the agent can search and add items itself. It reads the
          registries from <code className="font-mono">components.json</code>, so the entry above is
          all it needs. In <code className="font-mono">.mcp.json</code> (Claude Code) or the
          equivalent for your tool:
        </p>
        <CodeBlock language="json" code={mcpConfig} />
      </Section>

      <Section id="rules" title="A paragraph for CLAUDE.md or AGENTS.md">
        <p className="text-sm">
          If you would rather not install the skill, this is enough for an agent to find the rest on
          its own:
        </p>
        <CodeBlock language="md" code={rulesSnippet} />
      </Section>

      <Section id="prompts" title="Prompts that work">
        <ul className="flex flex-col gap-2 text-sm">
          <li>
            "Build a landing page for a family clinic with MedKit: header, hero, services, doctors,
            opening hours, locations, an appointment request form and a footer. Use fictional data."
          </li>
          <li>
            "Add a patient chart page with MedKit: dashboard shell, patient banner, vitals card,
            allergy list, medication list and lab results from our API's patient record."
          </li>
          <li>"Switch the site to the navy preset and make the hero use the muted variant."</li>
        </ul>
        <p className="text-muted-foreground text-sm">
          The components are presentation only. Reference ranges and flags are defaults your
          application must validate, and nothing here is medical advice. See{' '}
          <Link to="/docs/installation" className="underline underline-offset-4">
            Installation
          </Link>{' '}
          and{' '}
          <Link to="/docs/theming" className="underline underline-offset-4">
            Theming
          </Link>
          .
        </p>
      </Section>
    </article>
  )
}
