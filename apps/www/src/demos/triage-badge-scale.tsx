import { TriageBadgeScale } from '@registry/medkit/triage-badge-scale/triage-badge-scale'
import type { TriageScale } from '@registry/medkit/triage-badge/triage-badge'
import { triageLevels, type TriageLevel } from '@registry/medkit/lib/medkit'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

// Words after the Manchester Triage System, as a site override.
const manchester: TriageScale = {
  name: 'MTS',
  labels: { 1: 'Immediate', 2: 'Very urgent', 3: 'Urgent', 4: 'Standard', 5: 'Non-urgent' },
}

// Fictional worklist.
const worklist: { bed: string; name: string; level: TriageLevel; complaint: string }[] = [
  { bed: 'A4', name: 'Maria Clara Santos', level: 2, complaint: 'Chest pain' },
  { bed: 'B2', name: 'Gabriela Silang', level: 3, complaint: 'Abdominal pain' },
  { bed: 'C7', name: 'Juan Dela Cruz', level: 4, complaint: 'Ankle sprain' },
]

export function TriageBadgeScaleDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        {triageLevels.map((level) => (
          <TriageBadgeScale key={level} level={level} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <TriageBadgeScale level={1} variant="soft" />
        <TriageBadgeScale level={3} variant="outline" />
        <TriageBadgeScale level={2} variant="soft" scale={manchester} />
      </div>

      <div className="max-w-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Bed</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Acuity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {worklist.map((row) => (
              <TableRow key={row.bed}>
                <TableCell className="font-mono">{row.bed}</TableCell>
                <TableCell>
                  <div className="font-medium">{row.name}</div>
                  <div className="text-muted-foreground text-xs">{row.complaint}</div>
                </TableCell>
                <TableCell>
                  <TriageBadgeScale level={row.level} dense showLabel={false} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
