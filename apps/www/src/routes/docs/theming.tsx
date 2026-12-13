import { Link, createFileRoute } from '@tanstack/react-router'
import { CodeBlock } from '@/components/code-block'
import { PresetCard } from '@/components/preset-card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { presets } from '@/lib/presets'
import { colorTokens, type TokenRow } from '@/lib/tokens'
import { site } from '@/site'

export const Route = createFileRoute('/docs/theming')({ component: Theming })

const colourSnippet = `/* app.css, after the tokens shadcn init wrote */
:root {
  --primary: #1d4ed8;
  --primary-foreground: #ffffff;
  --ring: #1d4ed8;
  --medkit-critical: #b91c1c;
  --medkit-critical-soft: #fee2e2;
}

.dark {
  --primary: #60a5fa;
  --primary-foreground: #0b1220;
  --ring: #60a5fa;
  --medkit-critical: #f87171;
  --medkit-critical-soft: #3f1d1d;
}`

const fontSnippet = `@import '@fontsource-variable/inter';
@import '@fontsource/jetbrains-mono';

@theme inline {
  --font-sans: 'Inter Variable', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}`

const radiusSnippet = `@theme inline {
  --radius-lg: 8px; /* buttons, inputs, tabs */
  --radius-xl: 14px; /* cards, dialogs */
}`

const darkVariantSnippet = `@custom-variant dark (&:is(.dark *));`

const darkScriptSnippet = `const dark = localStorage.theme === 'dark' ||
  (!localStorage.theme && matchMedia('(prefers-color-scheme: dark)').matches)
document.documentElement.classList.toggle('dark', dark)`

const npmSnippet = `@import '${site.npmPackage}/styles.css';
/* Optional: the defaults on this page. Skip it when your project already defines the tokens. */
@import '${site.npmPackage}/theme.css';`

const radii = [
  { token: '--radius-sm', value: '3px', uses: 'Accents and small markers' },
  { token: '--radius-md', value: '4px', uses: 'Menu items, small buttons' },
  { token: '--radius-lg', value: '6px', uses: 'Buttons, inputs, tabs' },
  { token: '--radius-xl', value: '10px', uses: 'Cards, dialogs, tables' },
  { token: '--radius-4xl', value: '9999px', uses: 'Badges (pill)' },
]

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

function Code({ children }: { children: React.ReactNode }) {
  return <code className="font-mono">{children}</code>
}

function Theming() {
  const base = colorTokens.filter((token) => token.layer === 'base')
  const status = colorTokens.filter((token) => token.layer === 'status')
  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-12">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">Theming</h1>
        <p className="text-muted-foreground max-w-prose">
          Every MedKit component is styled with theme tokens and nothing else: no hex, no palette
          classes. Change the tokens in your own stylesheet and every component follows, in light
          and in dark mode, without touching the copied source.
        </p>
      </header>

      <Section id="layers" title="Two token layers">
        <p className="text-sm">
          <strong>Base tokens</strong> are the standard shadcn set that <Code>npx shadcn init</Code>{' '}
          writes into your CSS: <Code>--background</Code>, <Code>--card</Code>,{' '}
          <Code>--primary</Code>, <Code>--muted-foreground</Code>, <Code>--border</Code>,{' '}
          <Code>--ring</Code> and friends. MedKit uses them exactly as your own shadcn components
          do, so a theme you already have applies unchanged.
        </p>
        <p className="text-sm">
          <strong>Clinical status tokens</strong> come from the <Code>medkit-theme</Code> registry
          item: <Code>--medkit-normal</Code>, <Code>--medkit-abnormal</Code>,{' '}
          <Code>--medkit-critical</Code> and a soft tint of each. Items that show a status depend on
          it, so <Code>shadcn add</Code> writes the variables for you; add it once by hand if you
          want them before any component.
        </p>
        <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/medkit-theme`} />
        <p className="text-muted-foreground text-sm">
          Status colours are never the only cue: every component pairs them with a word or an icon,
          so a re-themed status stays readable for colour-blind readers and in print.
        </p>
      </Section>

      <Section id="colours" title="Overriding colours">
        <p className="text-sm">
          Redefine any token in <Code>:root</Code> for light mode and in <Code>.dark</Code> for dark
          mode. Keep each colour and its <Code>-foreground</Code> partner together, and give the
          focus ring the same hue as the primary. The full list with the defaults is in the{' '}
          <a href="#tokens" className="underline underline-offset-4">
            token reference
          </a>
          .
        </p>
        <CodeBlock language="css" code={colourSnippet} />
      </Section>

      <Section id="fonts" title="Fonts">
        <p className="text-sm">
          Components use <Code>font-sans</Code> for text and <Code>font-mono</Code> for identifiers
          and values. Both resolve to the Tailwind theme variables, so load your fonts and point the
          variables at them. MedKit's own defaults are IBM Plex Sans and IBM Plex Mono; pick a
          monospace face with tabular figures so vitals line up.
        </p>
        <CodeBlock language="css" code={fontSnippet} />
      </Section>

      <Section id="radius" title="Radius scale">
        <p className="text-sm">
          Corners follow the Tailwind radius scale, which shadcn's primitives read. MedKit's
          defaults are tight; raise them together to keep buttons rounder than their cards.
        </p>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Token</TableHead>
              <TableHead>Default</TableHead>
              <TableHead>Used by</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {radii.map((radius) => (
              <TableRow key={radius.token}>
                <TableCell>
                  <Code>{radius.token}</Code>
                </TableCell>
                <TableCell className="font-mono">{radius.value}</TableCell>
                <TableCell>{radius.uses}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <CodeBlock language="css" code={radiusSnippet} />
      </Section>

      <Section id="dark-mode" title="Dark mode">
        <p className="text-sm">
          Dark mode is the <Code>dark</Code> class on <Code>&lt;html&gt;</Code>: the{' '}
          <Code>.dark</Code> block above takes over and every <Code>dark:</Code> utility switches.
          Tailwind 4 needs the variant declared once in your CSS (shadcn init does this):
        </p>
        <CodeBlock language="css" code={darkVariantSnippet} />
        <p className="text-sm">
          Toggle the class however you like. To follow the OS and remember an override, run this
          before the first paint, then set <Code>localStorage.theme</Code> from your own switch. The
          Theme menu in this site's header does exactly that; its{' '}
          <a
            href={`${site.github}/blob/main/apps/www/src/lib/theme.ts`}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            source
          </a>{' '}
          is a starting point.
        </p>
        <CodeBlock language="js" code={darkScriptSnippet} />
      </Section>

      <Section id="presets" title="Presets">
        <p className="text-sm">
          A preset is a whole base palette, light and dark, as one registry item: install it and
          every component follows. Presets never touch the status colours. Preview any of them on
          this site, previews and fullscreen pages included; the choice is kept until you pick
          Default again, here or in the header's Theme menu.
        </p>
        <div className="grid gap-4">
          {presets.map((preset) => (
            <PresetCard key={preset.name} preset={preset.name} />
          ))}
        </div>
        <p className="text-muted-foreground text-sm">
          From npm, import <Code>{site.npmPackage}/themes/&lt;name&gt;.css</Code> instead of{' '}
          <Code>theme.css</Code>.
        </p>
        <p className="text-sm">
          None of them your colour? The{' '}
          <Link to="/docs/customizer" className="underline underline-offset-4">
            Customizer
          </Link>{' '}
          starts from any preset, takes your primary, radius and fonts, and writes the CSS.
        </p>
      </Section>

      <Section id="npm" title="The npm stylesheet and the registry">
        <p className="text-sm">
          With the registry you own the source, and your stylesheet already has the tokens. The npm
          package <Code>{site.npmPackage}</Code> ships two stylesheets instead:{' '}
          <Code>styles.css</Code> holds the utilities the bundled components use and resolves
          colours through the same token names; <Code>theme.css</Code> is optional and holds the
          defaults listed below, light and dark. Import it when you have no shadcn tokens yet, skip
          it when you do, and override tokens after it the same way as above.
        </p>
        <CodeBlock language="css" code={npmSnippet} />
        <p className="text-muted-foreground text-sm">
          See{' '}
          <Link to="/docs/installation" className="underline underline-offset-4">
            Installation
          </Link>{' '}
          for the two ways to install.
        </p>
      </Section>

      <Section id="tokens" title="Token reference">
        <p className="text-sm">
          The defaults this site runs on, read from its own stylesheet. The{' '}
          <Link to="/docs/brand" className="underline underline-offset-4">
            Brand
          </Link>{' '}
          page explains the choices behind them.
        </p>
        <TokenTable caption="Base tokens (shadcn)" tokens={base} />
        <TokenTable caption="Clinical status tokens (medkit-theme)" tokens={status} />
      </Section>
    </article>
  )
}

function Swatch({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-sm border"
        style={{ backgroundColor: value }}
      />
      <span className="font-mono text-xs">{value}</span>
    </span>
  )
}

function TokenTable({ caption, tokens }: { caption: string; tokens: TokenRow[] }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="type-eyebrow">{caption}</h3>
      <div className="bg-card overflow-x-auto rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Token</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Light</TableHead>
              <TableHead>Dark</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tokens.map((token) => (
              <TableRow key={token.name}>
                <TableCell>
                  <Code>--{token.name}</Code>
                </TableCell>
                <TableCell className="whitespace-normal">{token.role}</TableCell>
                <TableCell>
                  <Swatch value={token.light} />
                </TableCell>
                <TableCell>
                  <Swatch value={token.dark} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
