import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { Check, Moon, Sun, TriangleAlert } from 'lucide-react'
import { CodeBlock } from '@/components/code-block'
import { CustomizerPreview } from '@/components/customizer-preview'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useThemePreference } from '@/hooks/use-theme-preference'
import { isHex, normalizeHex } from '@/lib/color'
import {
  contrastReport,
  defaultDesign,
  deriveTheme,
  designCss,
  designSearch,
  fontLabels,
  isFontChoice,
  isRadiusScale,
  parseDesign,
  radiusLabels,
  radiusScales,
  type Design,
  type FontChoice,
  type RadiusScale,
} from '@/lib/customizer'
import { DEFAULT_PRESET, isPresetName, presets } from '@/lib/presets'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/docs/customizer')({
  // The design is the URL, so a link shares it; anything invalid takes its default.
  validateSearch: (search: Record<string, unknown>) => designSearch(parseDesign(search)),
  component: Customizer,
})

const AA = 4.5

function sameDesign(a: Design, b: Design): boolean {
  return (
    a.preset === b.preset &&
    a.primary === b.primary &&
    a.radius === b.radius &&
    a.sans === b.sans &&
    a.mono === b.mono
  )
}

function Customizer() {
  const search = Route.useSearch()
  const navigate = Route.useNavigate()
  const design = parseDesign(search)
  const { resolved, preset: sitePreset, custom, setCustom, setPreset } = useThemePreference()
  const [previewMode, setPreviewMode] = useState<'light' | 'dark' | null>(null)
  const mode = previewMode ?? resolved

  const theme = deriveTheme(design)
  const report = contrastReport(theme)
  const snippet = designCss(design, 'snippet')
  const applied =
    sitePreset === 'custom' && custom ? sameDesign(parseDesign(custom.design), design) : false

  function update(patch: Partial<Design>) {
    void navigate({ search: designSearch({ ...design, ...patch }), replace: true })
  }

  function choosePreset(preset: string) {
    if (!isPresetName(preset)) return
    // A new starting point: the primary follows unless the reader changed it already.
    const keepPrimary = design.primary !== defaultDesign(design.preset).primary
    update({ preset, primary: keepPrimary ? design.primary : defaultDesign(preset).primary })
  }

  return (
    <article className="flex flex-col gap-10">
      <header className="flex flex-col gap-3">
        <p className="type-eyebrow">Docs</p>
        <h1 className="type-display">Customizer</h1>
        <p className="text-muted-foreground max-w-prose text-base">
          Start from a preset, pick your primary colour, a radius scale and fonts, and watch real
          components follow. Copy the CSS when it looks right, or try it on this whole site first.
          The dependent tokens are derived for you; the status colours never change. See{' '}
          <Link to="/docs/theming" className="underline underline-offset-4">
            Theming
          </Link>{' '}
          for what each token does.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <section aria-labelledby="design-heading" className="flex flex-col gap-6">
          <h2 id="design-heading" className="type-title">
            Design
          </h2>

          <Field label="Start from" id="preset">
            <ToggleGroup
              type="single"
              value={design.preset}
              onValueChange={(value) => value && choosePreset(value)}
              aria-labelledby="preset-label"
              className="flex-wrap"
            >
              {presets.map((candidate) => (
                <ToggleGroupItem key={candidate.name} value={candidate.name}>
                  <span
                    aria-hidden="true"
                    className="size-3 rounded-full border"
                    style={{ backgroundColor: candidate[mode].primary }}
                  />
                  {candidate.name === DEFAULT_PRESET
                    ? 'Default'
                    : candidate.title.replace(/ theme$/i, '')}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>

          <PrimaryField value={design.primary} onChange={(primary) => update({ primary })} />

          <Field label="Radius" id="radius">
            <ToggleGroup
              type="single"
              value={design.radius}
              onValueChange={(value) => isRadiusScale(value) && update({ radius: value })}
              aria-labelledby="radius-label"
            >
              {(Object.keys(radiusScales) as RadiusScale[]).map((scale) => (
                <ToggleGroupItem key={scale} value={scale}>
                  {radiusLabels[scale]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>

          <Field label="Text font" id="sans">
            <ToggleGroup
              type="single"
              value={design.sans}
              onValueChange={(value) => isFontChoice(value) && update({ sans: value })}
              aria-labelledby="sans-label"
            >
              {(['plex', 'system'] as FontChoice[]).map((choice) => (
                <ToggleGroupItem key={choice} value={choice}>
                  {fontLabels.sans[choice]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>

          <Field label="Mono font" id="mono">
            <ToggleGroup
              type="single"
              value={design.mono}
              onValueChange={(value) => isFontChoice(value) && update({ mono: value })}
              aria-labelledby="mono-label"
            >
              {(['plex', 'system'] as FontChoice[]).map((choice) => (
                <ToggleGroupItem key={choice} value={choice}>
                  {fontLabels.mono[choice]}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </Field>

          <div className="flex flex-col gap-2" aria-live="polite">
            <h3 className="type-eyebrow">Text on primary</h3>
            <ContrastLine mode="Light" ratio={report.light} />
            <ContrastLine mode="Dark" ratio={report.dark} />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              type="button"
              aria-pressed={applied}
              onClick={() => setCustom({ ...design }, designCss(design, 'site'))}
            >
              {applied ? (
                <>
                  <Check aria-hidden="true" data-icon="inline-start" />
                  Applied to this site
                </>
              ) : (
                'Apply to this site'
              )}
            </Button>
            {sitePreset === 'custom' ? (
              <Button type="button" variant="outline" onClick={() => setPreset(design.preset)}>
                Reset
              </Button>
            ) : null}
          </div>
        </section>

        <section aria-labelledby="preview-heading" className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="preview-heading" className="type-title">
              Preview
            </h2>
            <ToggleGroup
              type="single"
              value={mode}
              onValueChange={(value) =>
                (value === 'light' || value === 'dark') && setPreviewMode(value)
              }
              aria-label="Preview appearance"
            >
              <ToggleGroupItem value="light" aria-label="Light">
                <Sun aria-hidden="true" />
              </ToggleGroupItem>
              <ToggleGroupItem value="dark" aria-label="Dark">
                <Moon aria-hidden="true" />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <CustomizerPreview design={design} mode={mode} />
        </section>
      </div>

      <section aria-labelledby="css-heading" className="flex flex-col gap-4">
        <h2 id="css-heading" className="type-title">
          Your CSS
        </h2>
        <p className="text-muted-foreground max-w-prose text-sm">
          Paste this after the tokens in your stylesheet. It only sets the tokens that change with
          your primary, so install the <strong>{presetLabel(design.preset)}</strong> preset first
          (or keep the house palette) and let this block override it. Share the design with the
          address of this page.
        </p>
        <CodeBlock code={snippet} language="css" />
      </section>
    </article>
  )
}

function presetLabel(name: string): string {
  const preset = presets.find((candidate) => candidate.name === name)
  if (!preset || name === DEFAULT_PRESET) return 'Default'
  return preset.title.replace(/ theme$/i, '')
}

function Field({ label, id, children }: { label: string; id: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span id={`${id}-label`} className="text-sm font-medium">
        {label}
      </span>
      {children}
    </div>
  )
}

function PrimaryField({ value, onChange }: { value: string; onChange: (hex: string) => void }) {
  // The text field keeps what the reader typed until it is a colour; the picker is always valid.
  const [draft, setDraft] = useState(value)
  const [lastValue, setLastValue] = useState(value)
  if (value !== lastValue) {
    setLastValue(value)
    setDraft(value)
  }
  const invalid = !isHex(draft)
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="primary-hex" className="text-sm font-medium">
        Primary colour
      </label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          aria-label="Pick primary colour"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="border-input bg-background size-9 shrink-0 cursor-pointer rounded-md border p-1"
        />
        <Input
          id="primary-hex"
          value={draft}
          spellCheck={false}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? 'primary-hex-error' : undefined}
          onChange={(event) => {
            const next = event.target.value
            setDraft(next)
            if (isHex(next)) onChange(normalizeHex(next))
          }}
          className="font-mono"
        />
      </div>
      {invalid ? (
        <p id="primary-hex-error" className="text-destructive text-xs">
          Six hex digits, like #0f766e. The last valid colour stays in the preview.
        </p>
      ) : null}
    </div>
  )
}

function ContrastLine({ mode, ratio }: { mode: string; ratio: number }) {
  const passes = ratio >= AA
  return (
    <p className={cn('flex items-center gap-2 text-sm', !passes && 'text-destructive')}>
      {passes ? (
        <Check aria-hidden="true" className="size-4" />
      ) : (
        <TriangleAlert aria-hidden="true" className="size-4" />
      )}
      <span>
        {mode}: {ratio.toFixed(1)}:1,{' '}
        {passes
          ? 'passes AA'
          : 'below AA, so button text will be hard to read; pick a darker or lighter primary'}
      </span>
    </p>
  )
}
