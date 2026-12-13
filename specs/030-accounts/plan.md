# Implementation Plan: Phases 6 and 7

Same conventions as `specs/028-phase-4/plan.md`: one folder per item, `<item>Variants` cva
with `default` plus `plain`/`outline` (cards and forms) or `striped` (tables), `dense`,
`data-slot`, `data-variant`, forwarded props, vocabulary tables at the top, tests with
accessible queries (`userEvent.setup({ delay: null })`, 15 s timeouts on long form tests),
demo with variant switch + Dense toggle, changeset, and
`specs/030-accounts/contracts/<item>.md` with the registry.json entry, the DocsItem (with its
three import lines) and the npm export line; the integrating session wires the shared files
(`registry.json`, `src/docs/registry.tsx`, `packages/react/src/index.ts`, README, ROADMAP).

Primitives available: accordion, avatar, badge, breadcrumb, button, card, carousel, chart,
checkbox, collapsible, command, dialog, dropdown-menu, field, input, input-group, input-otp,
label, navigation-menu, radio-group, select, separator, sheet, sidebar, skeleton, switch,
table, tabs, textarea, toggle, toggle-group, tooltip.

Forms follow `intake-form`: plain state, shadcn `field`, validate on submit, focus the first
problem, `onSubmit` promise for busy/done/failed, `initial` for prefill. Sign-in forms take an
`AppBrand` (`brand` prop) and `hrefs` for their links; `login-form-split` composes `LoginForm`
(`@/components/login-form`, registryDependencies `@medkit/login-form`) inside a two-column
page. `two-factor-setup` renders the QR code as an `<img>` from `qrCodeUrl` when given
(generation is the application's job) and always shows the secret.

Groups built in parallel by forks:

- A: patient-registration-form, emergency-contact-card, insurance-card
- B: login-form, login-form-split, forgot-password-form, reset-password-form
- C: otp-form, two-factor-setup, account-setup-form, session-timeout-dialog
- D: questionnaire, referral-form, prescription-form
- E: message-thread, queue-board, invoice-summary, audit-log-table
