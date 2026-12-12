import { Check, Eye } from 'lucide-react'
import { CodeBlock } from '@/components/code-block'
import { Button } from '@/components/ui/button'
import { useThemePreference } from '@/hooks/use-theme-preference'
import { cn } from '@/lib/utils'
import { DEFAULT_PRESET, findPreset, type PresetName } from '@/lib/presets'
import { site } from '@/site'

const swatches = [
  { token: 'background', label: 'Canvas' },
  { token: 'card', label: 'Surface' },
  { token: 'primary', label: 'Primary' },
  { token: 'accent', label: 'Accent' },
] as const

export interface PresetCardProps {
  preset: PresetName
  className?: string
}

/**
 * One palette preset: its swatches in the appearance in force, the install command, and a
 * button that previews it on the whole site (every page follows through the stored choice).
 */
export function PresetCard({ preset: name, className }: PresetCardProps) {
  const preset = findPreset(name)
  const { resolved, preset: active, setPreset } = useThemePreference()
  const values = preset[resolved]
  const previewing = active === name

  return (
    <section
      aria-labelledby={`preset-${name}`}
      data-preset-card={name}
      className={cn('bg-card flex flex-col gap-4 rounded-xl border p-4', className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <h3 id={`preset-${name}`} className="font-semibold">
            {preset.title}
            {name === DEFAULT_PRESET ? (
              <span className="text-muted-foreground font-normal"> · default</span>
            ) : null}
          </h3>
          <p className="text-muted-foreground text-sm">{preset.description}</p>
        </div>
        <Button
          type="button"
          variant={previewing ? 'default' : 'outline'}
          size="sm"
          aria-pressed={previewing}
          onClick={() => setPreset(name)}
          className="shrink-0"
        >
          {previewing ? (
            <Check aria-hidden="true" data-icon="inline-start" />
          ) : (
            <Eye aria-hidden="true" data-icon="inline-start" />
          )}
          {previewing ? 'Previewing' : 'Preview on this site'}
        </Button>
      </div>
      <ul className="grid grid-cols-4 gap-2">
        {swatches.map((swatch) => (
          <li key={swatch.token} className="flex flex-col gap-1">
            <span
              aria-hidden="true"
              className="h-10 rounded-lg border"
              style={{ backgroundColor: values[swatch.token] }}
            />
            <span className="text-muted-foreground text-xs">{swatch.label}</span>
            <code className="font-mono text-[11px]">{values[swatch.token]}</code>
          </li>
        ))}
      </ul>
      <CodeBlock language="sh" code={`npx shadcn@latest add ${site.namespace}/theme-${name}`} />
    </section>
  )
}
