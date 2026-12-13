# Feature Specification: LLM-friendly docs

**Feature Branch**: `027-llm-docs` | **Created**: 2026-12-13 | **Status**: In progress
**Input**: "lets make our docs llm friendly so it easy to vibe code when using this project to create webapp/site"

## User Scenarios & Testing

### User Story 1 - An AI coding agent learns the kit in one fetch (P1)

A developer tells Claude Code, Cursor or Codex "build a clinic website with MedKit". The agent
fetches `/llms.txt`, finds a guide and one Markdown page per item, reads the ones it needs
(install command, usage, props, the record types the props take), and writes correct code
without opening the React docs site, which is client-rendered and empty to a fetcher.

**Acceptance**: `/llms.txt` lists every item with a one-line description and a link to
`/docs/<name>.md`; `/docs/<name>.md` holds title, description, install command, npm import,
usage, props table, the `@/lib/medkit` record types the props reference, and the source;
`/llms-full.txt` holds the guide, every record type and every item page without sources.

### User Story 2 - Install a skill into the consumer project (P1)

`npx shadcn@latest add @medkit/agent-skill` drops `.claude/skills/medkit/SKILL.md` into the
project: what MedKit is, how to add items, the conventions (variant, dense, records, status
words, fictional data), the catalog with one line per item, and where to fetch details.
Cursor and Codex users paste the same file into their rules.

### User Story 3 - Copy a page for a chat (P2)

Every component page has "Copy as Markdown" and "Open Markdown" controls; a docs page
`/docs/ai` explains the setup for AI tools: the registry entry in `components.json`, the
shadcn MCP server, the skill, the llms links and a prompt snippet for `CLAUDE.md`/`AGENTS.md`.

### Edge Cases

- Items without props (themes) get a page without a props table.
- Design families list their designs on each page.
- Generated files are not committed; `registry:build` regenerates them before `shadcn build`.

## Requirements

- FR-001 `scripts/build-llm-docs.mjs` generates `public/llms.txt`, `public/llms-full.txt`,
  `public/docs/guide.md`, `public/docs/agent-skill.md`, `public/docs/<name>.md` and
  `registry/medkit/agent-skill/SKILL.md` from the docs manifest, `registry.json`,
  `lib/medkit.ts` and a hand-written guide; it runs inside `registry:build`.
- FR-002 Registry item `agent-skill` (`registry:file`, target `.claude/skills/medkit/SKILL.md`).
- FR-003 `/docs/ai` page and links from the sidebar and Installation.
- FR-004 Component page controls to copy and open the Markdown.
- FR-005 Pure generation functions in `src/docs/llm-docs.ts` with tests; CI asserts the
  generated files exist.

## Success Criteria

- SC-001 An agent given only `/llms.txt` can produce a working `PatientBanner` and a clinic
  landing page without reading TSX from the site.
- SC-002 Every registry item appears in `llms.txt`, `llms-full.txt` and the skill catalog.
