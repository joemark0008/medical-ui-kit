import { Monitor, Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useThemePreference } from '@/hooks/use-theme-preference'
import { DEFAULT_PRESET, isPresetName, presets } from '@/lib/presets'
import { isThemePreference } from '@/lib/theme'

const choices = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
] as const

/** Light / Dark / System and the palette presets; the button shows the appearance in force. */
export function ThemeToggle({ className }: { className?: string }) {
  const { preference, resolved, preset, set, setPreset } = useThemePreference()
  const Current = resolved === 'dark' ? Moon : Sun
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Theme" className={className}>
          <Current aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>Appearance</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={preference}
          onValueChange={(value) => {
            if (isThemePreference(value)) set(value)
          }}
        >
          {choices.map(({ value, label, Icon }) => (
            <DropdownMenuRadioItem key={value} value={value}>
              <Icon aria-hidden="true" />
              {label}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Palette</DropdownMenuLabel>
        <DropdownMenuRadioGroup
          value={preset}
          onValueChange={(value) => {
            if (isPresetName(value)) setPreset(value)
          }}
        >
          {presets.map((candidate) => (
            <DropdownMenuRadioItem key={candidate.name} value={candidate.name}>
              <span
                aria-hidden="true"
                className="size-3.5 rounded-full border"
                style={{ backgroundColor: candidate[resolved].primary }}
              />
              {candidate.name === DEFAULT_PRESET
                ? 'Default'
                : candidate.title.replace(/ theme$/i, '')}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
