import { useState } from 'react'
import {
  StatCardStrip,
  type StatCardStripVariant,
} from '@registry/medkit/stat-card-strip/stat-card-strip'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { wardStats } from './shell-data'

const variants: { id: StatCardStripVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'plain', label: 'Plain' },
]

export function StatCardStripDemo() {
  const [variant, setVariant] = useState<StatCardStripVariant>('default')
  const [dense, setDense] = useState(false)
  const [selectedId, setSelectedId] = useState<string | undefined>('wait')
  const selected = wardStats.find((s) => s.id === selectedId)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <ToggleGroup
          type="single"
          size="sm"
          variant="outline"
          spacing={0}
          aria-label="Strip look"
          value={variant}
          onValueChange={(value) => {
            if (value) setVariant(value as StatCardStripVariant)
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
        <span className="text-muted-foreground text-sm" aria-live="polite">
          {selected ? `Selected: ${selected.label}` : 'Select a figure'}
        </span>
      </div>

      {/* Fictional ward figures */}
      <StatCardStrip
        title="Ward 4B · Monday morning"
        stats={wardStats}
        variant={variant}
        dense={dense}
        selectedId={selectedId}
        onSelect={(stat) => setSelectedId(stat.id)}
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <StatCardStrip stats={wardStats.slice(0, 2)} variant={variant} dense={dense} />
        <StatCardStrip stats={[]} variant={variant} dense={dense} loading loadingStats={2} />
      </div>
    </div>
  )
}
