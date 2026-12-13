# Implementation Plan: LLM-friendly docs

Pure module `apps/www/src/docs/llm-docs.ts` (`typeDeclarations`, `referencedTypes`,
`itemMarkdown`, `llmsIndex`, `llmsFull`, `agentSkill`), wired by `src/docs/llm-docs-build.ts`
(imports manifest, registry.json, `lib/medkit.ts?raw`, `llm-guide.md?raw`, `site`) which
returns `{ path, content }[]`. `scripts/build-llm-docs.mjs` loads it through Vite's SSR module
loader (demos import React components and `?raw` sources, so plain Node cannot import the
manifest) and writes the files. The component page lazy-loads the build module for "Copy as
Markdown". `/docs/ai` route documents the setup. Generated outputs are git-ignored.
