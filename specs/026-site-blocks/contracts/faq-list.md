# faq-list

## registry.json entry

```json
{
  "name": "faq-list",
  "type": "registry:component",
  "title": "FAQ List",
  "description": "Questions and answers for a clinic website on the shadcn accordion: grouped by topic, one or several answers open, an entry open by default or by #id deep link, controlled or not, a live search over questions and answers with a results line; default/plain/card looks and a dense mode; \"No questions yet\" when empty.",
  "dependencies": ["class-variance-authority"],
  "registryDependencies": ["accordion", "input", "@medkit/medkit-utils"],
  "files": [{ "path": "registry/medkit/faq-list/faq-list.tsx", "type": "registry:component" }],
  "categories": ["site"]
}
```

## DocsItem (src/docs/registry.tsx)

```tsx
import { FaqListDemo } from '@/demos/faq-list'
import faqListDemoSource from '@/demos/faq-list.tsx?raw'
import faqListSource from '@registry/medkit/faq-list/faq-list.tsx?raw'

  {
    name: 'faq-list',
    exportName: 'FaqList',
    title: 'FAQ List',
    type: 'component',
    category: 'site',
    description:
      'Questions and answers on the shadcn accordion, grouped by topic, searchable and deep-linkable: each entry carries its id, so #id in the address or defaultOpenId opens it. Says "No questions yet" when empty.',
    dependsOn: ['accordion', 'input', 'medkit-utils'],
    demo: FaqListDemo,
    demoSource: faqListDemoSource,
    source: faqListSource,
    usage: `import { FaqList } from '@/components/faq-list'

<FaqList
  entries={[
    { id: 'book', question: 'How do I book?', answer: 'Call reception or use the form.', topic: 'Appointments' },
    { id: 'parking', question: 'Is there parking?', answer: 'Yes, on Mabini Street.' },
  ]}
  defaultOpenId={location.hash.slice(1) || undefined}
  searchable
/>`,
    props: [
      { name: 'entries', type: 'FaqEntry[]', description: 'id, question, answer, topic. Grouped with groupFaq.', required: true },
      { name: 'title', type: 'ReactNode', description: 'Heading; defaults to "Frequently asked questions".' },
      { name: 'note', type: 'ReactNode', description: 'Short line under the heading.' },
      { name: 'grouped', type: 'boolean', description: 'Group under topic headings. Defaults to true when any entry has a topic.' },
      { name: 'type', type: "'single' | 'multiple'", description: 'One answer open at a time (collapsible), or several. Default single.' },
      { name: 'defaultOpenId', type: 'string', description: 'Entry open at first render.' },
      { name: 'openId', type: 'string', description: 'Controlled open entry (single).' },
      { name: 'onOpenChange', type: '(id: string | undefined) => void', description: 'Called with the open entry, or undefined when all are closed.' },
      { name: 'searchable', type: 'boolean', description: 'Search box over questions and answers; a status line reads "N questions" or "No questions match".' },
      { name: 'headingLevel', type: '2 | 3 | 4', description: 'Heading level of the title; topics are one below. Default 2.' },
      { name: 'variant', type: "'default' | 'plain' | 'card'", description: 'Look, from faqListVariants.' },
      { name: 'dense', type: 'boolean', description: 'Tighter rows and smaller text.' },
      { name: '...props', type: "ComponentProps<'section'>", description: 'Forwarded to the root section.' },
    ],
  },
```

## npm export (packages/react/src/index.ts)

```ts
export * from '@registry/medkit/faq-list/faq-list'
```
