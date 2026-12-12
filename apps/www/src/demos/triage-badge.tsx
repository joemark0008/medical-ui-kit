import { useState } from 'react'
import {
  TriageBadge,
  type TriageBadgeVariant,
  type TriageScale,
} from '@registry/medkit/triage-badge/triage-badge'
import { triageLevels, type TriageLevel } from '@registry/medkit/lib/medkit'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const variants: { id: TriageBadgeVariant; label: string }[] = [
  { id: 'default', label: 'Default' },
  { id: 'solid', label: 'Solid' },
  { id: 'outline', label: 'Outline' },
]

// Words after the Manchester Triage System, as a site override.
const manchester: TriageScale = {
  name: 'MTS',
  labels: { 1: 'Immediate', 2: 'Very urgent', 3: 'Urgent', 4: 'Standard', 5: 'Non-urgent' },
}

// Fictional worklist.
const worklist: {
  bed: string
  name: string
  level: TriageLevel
  complaint: string
  waited: string
}[] = [
  { bed: 'R1', name: 'Andres Bonifacio', level: 1, complaint: 'Cardiac arrest', waited: '0 min' },
  { bed: 'A4', name: 'Maria Clara Santos', level: 2, complaint: 'Chest pain', waited: '6 min' },
  { bed: 'B2', name: 'Gabriela Silang', level: 3, complaint: 'Abdominal pain', waited: '42 min' },
  { bed: 'C7', name: 'Juan Dela Cruz', level: 4, complaint: 'Ankle sprain', waited: '1 h 10 min' },
  {
    bed: 'W3',
    name: 'Lapu Lapu',
    level: 5,
    complaint: 'Prescription refill',
    waited: '2 h 05 min',
  },
]

export function TriageBadgeDemo() {
  const [variant, setVariant] = useState<TriageBadgeVariant>('default')
  const [dense, setDense] = useState(false)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <ToggleGroup
            type="single"
            size="sm"
            variant="outline"
            spacing={0}
            aria-label="Badge look"
            value={variant}
            onValueChange={(value) => {
              if (value) setVariant(value as TriageBadgeVariant)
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
        <div className="flex flex-wrap items-center gap-2">
          {triageLevels.map((level) => (
            <TriageBadge key={level} level={level} variant={variant} dense={dense} />
          ))}
        </div>
      </div>

      <section aria-label="All looks" className="flex flex-col gap-2">
        {variants.map((v) => (
          <div key={v.id} className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground w-16 text-xs">{v.label}</span>
            {triageLevels.map((level) => (
              <TriageBadge key={level} level={level} variant={v.id} dense={dense} />
            ))}
          </div>
        ))}
      </section>

      <section aria-label="Manchester scale" className="flex flex-col gap-2">
        <p className="text-muted-foreground text-sm">A local scale through `scale`:</p>
        <div className="flex flex-wrap items-center gap-2">
          {triageLevels.map((level) => (
            <TriageBadge
              key={level}
              level={level}
              scale={manchester}
              variant={variant}
              dense={dense}
            />
          ))}
        </div>
      </section>

      <div className="overflow-hidden rounded-xl border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bed</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Acuity</TableHead>
              <TableHead>Complaint</TableHead>
              <TableHead className="text-right">Waiting</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {worklist.map((row) => (
              <TableRow key={row.bed}>
                <TableCell className="font-mono">{row.bed}</TableCell>
                <TableCell className="font-medium">{row.name}</TableCell>
                <TableCell>
                  <TriageBadge level={row.level} variant={variant} dense />
                </TableCell>
                <TableCell>{row.complaint}</TableCell>
                <TableCell className="text-right tabular-nums">{row.waited}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
