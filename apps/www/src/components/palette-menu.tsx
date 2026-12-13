import { ChevronDown, Palette } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useThemePreference } from '@/hooks/use-theme-preference'
import { DEFAULT_PRESET, presets } from '@/lib/presets'
import { isPaletteChoice, type PaletteChoice } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function presetLabel(name: PaletteChoice): string {
  if (name === DEFAULT_PRESET) return 'Default'
  if (name === 'custom') return 'Custom'
  const preset = presets.find((candidate) => candidate.name === name)
  return preset ? preset.title.replace(/ theme$/i, '') : name
}

/**
 * The palette radio items: one per preset with a swatch of its primary in the appearance in
 * force, plus Custom while a customizer design is stored.
 */
export function PaletteRadioItems() {
  const { resolved, custom } = useThemePreference()
  const customPrimary =
    custom && typeof custom.design.primary === 'string' ? custom.design.primary : undefined
  return (
    <>
      {custom ? (
        <DropdownMenuRadioItem value="custom">
          <span
            aria-hidden="true"
            className="size-3.5 rounded-full border"
            style={{ backgroundColor: customPrimary }}
          />
          Custom
        </DropdownMenuRadioItem>
      ) : null}
      {presets.map((candidate) => (
        <DropdownMenuRadioItem key={candidate.name} value={candidate.name}>
          <span
            aria-hidden="true"
            className="size-3.5 rounded-full border"
            style={{ backgroundColor: candidate[resolved].primary }}
          />
          {presetLabel(candidate.name)}
        </DropdownMenuRadioItem>
      ))}
    </>
  )
}

/**
 * A "Palette: <name>" dropdown that previews a preset on the whole site. Lives in every
 * component preview toolbar so any component can be seen in any palette; the header's Theme
 * menu offers the same choice.
 */
export function PaletteMenu({ className }: { className?: string }) {
  const { preset, setPreset } = useThemePreference()
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className={cn('gap-1.5', className)}>
          <Palette aria-hidden="true" data-icon="inline-start" />
          <span className="text-muted-foreground hidden sm:inline">Palette:</span>{' '}
          {presetLabel(preset)}
          <ChevronDown aria-hidden="true" data-icon="inline-end" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuRadioGroup
          value={preset}
          onValueChange={(value) => {
            if (isPaletteChoice(value)) setPreset(value)
          }}
        >
          <PaletteRadioItems />
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
