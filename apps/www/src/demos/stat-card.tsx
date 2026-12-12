import { useState } from 'react'
import { StatCard, type StatCardVariant } from '@registry/medkit/stat-card/stat-card'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { wardStats } from './shell-data'

const variants: { id: StatCardVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
  { id: 'outline', label: 'Outline' },
]

export function StatCardDemo() {
  const [variant, setVariant] = useState<StatCardVariant>('default')
  const [dense, setDense] = useState(false)
  const [selected, setSelected] = useState<string>()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Tile look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as StatCardVariant)
          }}
        >
          {variants.map((v) => (
            <ToggleGroupItem key={v.id} value={v.id}>
              {v.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <Toggle size="sm" variant="outline" pressed={dense} onPressedChange={setDense}>
          Dense
        </Toggle>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {wardStats.map((stat) => (
          <StatCard
            key={stat.id}
            stat={stat}
            variant={variant}
            dense={dense}
            onSelect={(s) => setSelected(s.label)}
          />
        ))}
        <StatCard stat={wardStats[0]!} variant={variant} dense={dense} loading />
      </div>
      <p className="text-muted-foreground text-sm">Selected: {selected ?? 'none'}</p>
    </div>
  )
}
