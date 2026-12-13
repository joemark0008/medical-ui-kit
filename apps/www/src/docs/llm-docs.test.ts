import { describe, expect, it } from 'vitest'
import { generateLlmDocs, itemPageMarkdown, llmDocsInput } from './llm-docs-build'
import { agentSkill, llmsFull, llmsIndex, referencedTypes, typeDeclarations } from './llm-docs'

const input = llmDocsInput()

describe('typeDeclarations', () => {
  const declarations = typeDeclarations(input.medkitSource)

  it('collects the exported records and vocabularies with their doc comments, not functions', () => {
    expect(declarations.get('Patient')).toMatch(/^export interface Patient \{[\s\S]*\n\}$/)
    expect(declarations.get('SiteBrand')).toMatch(/^\/\*\* The organisation[\s\S]*\n\}$/)
    expect(declarations.get('PatientSex')).toContain("export type PatientSex = 'female'")
    expect(declarations.get('patientStatusLabel')).toMatch(/\n\}$/)
    expect(declarations.has('formatDate')).toBe(false)
    expect(declarations.has('matchPatients')).toBe(false)
  })

  it('follows references between records', () => {
    expect(referencedTypes('patient: Patient', declarations)).toEqual(
      expect.arrayContaining(['Patient', 'PatientSex', 'PatientStatus']),
    )
    expect(referencedTypes('nothing here', declarations)).toEqual([])
  })
})

describe('item pages', () => {
  it('hold install, npm import, usage, props, records and source', () => {
    const page = itemPageMarkdown('patient-banner')!
    expect(page).toContain('# Patient Banner')
    expect(page).toContain('npx shadcn@latest add @medkit/patient-banner')
    expect(page).toContain("import { PatientBanner } from '@joemark0008/medkit'")
    expect(page).toContain('## Usage')
    expect(page).toContain('## Props')
    expect(page).toContain('| `patient` (required) |')
    expect(page).toContain('export interface Patient {')
    expect(page).toContain('## Source (`patient-banner.tsx`)')
    expect(page).not.toContain('undefined')
  })

  it('lists the designs of a family and treats themes as CSS', () => {
    expect(itemPageMarkdown('patient-table')).toContain('patient-table-cards (Cards)')
    const theme = itemPageMarkdown('theme-navy')!
    expect(theme).toContain("@import '@joemark0008/medkit/themes/navy.css'")
    expect(theme).not.toContain('## Props')
    expect(itemPageMarkdown('nope')).toBeUndefined()
  })
})

describe('index, full file and skill', () => {
  it('list every item', () => {
    const index = llmsIndex(input)
    const full = llmsFull(input)
    const skill = agentSkill(input)
    for (const item of input.items) {
      expect(index).toContain(`/docs/${item.name}.md`)
      expect(full).toContain(`# ${item.title}`)
      expect(skill).toContain(`\`${item.name}\``)
    }
    expect(index.startsWith('# MedKit\n')).toBe(true)
    expect(full).toContain('# Shared records')
    expect(full).toContain('export interface OpeningHours {')
    expect(full).not.toContain('## Source')
    expect(skill.startsWith('---\nname: medkit\n')).toBe(true)
    expect(skill).not.toMatch(/\{\{\w+\}\}/)
  })

  it('generates one file per item plus the index, full file, guide and skill', () => {
    const files = generateLlmDocs()
    const paths = files.map((f) => f.path)
    expect(paths).toContain('public/llms.txt')
    expect(paths).toContain('public/llms-full.txt')
    expect(paths).toContain('public/docs/guide.md')
    expect(paths).toContain('registry/medkit/agent-skill/SKILL.md')
    expect(paths.filter((p) => /^public\/docs\/.+\.md$/.test(p)).length).toBe(
      input.items.length + 2,
    )
    expect(files.every((f) => f.content.length > 0)).toBe(true)
  })
})
