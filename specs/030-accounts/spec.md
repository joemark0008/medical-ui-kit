# Feature Specification: Phase 6 and 7 - registration, sign-in, accounts, coverage, forms, messaging and billing

**Feature Branch**: `030-accounts` | **Created**: 2026-12-14 | **Status**: In progress
**Input**: "lets add this to build component, add to roadmap and start, patient registration
form, login pages, please suggest more" then "go and build it all" (ROADMAP.md Phases 6 and 7)

## User Scenarios & Testing

### User Story 1 - Register a patient (P1)

A registrar fills in the administrative record of a new patient and gets a
`PatientRegistration` back; the app assigns the record number or the registrar types one.

**Acceptance**: `patient-registration-form` in sections (identity, contact, address, emergency
contact, insurance, care, consents), validates on submit with messages and focus to the first
problem, sections can be left out, sending/sent/failed in words, `variant` + `dense`.

### User Story 2 - Sign in and recover access (P1)

Staff sign in with email or username and password, can show the password, be remembered,
recover a forgotten password, set a new one against the rules shown, and enter a verification
code sent to a masked contact.

**Acceptance**: `login-form` (+ `login-form-split` design), `forgot-password-form`,
`reset-password-form`, `otp-form`. Every form: `onSubmit` promise drives busy and done states,
server errors in `role="alert"`, links are real links (`hrefs` props), no account enumeration in
copy, autocomplete attributes set (`username`, `current-password`, `new-password`,
`one-time-code`).

### User Story 3 - Keep the session and the account safe (P2)

`session-timeout-dialog` warns before auto-logout with a live countdown; `account-setup-form`
accepts an invite; `two-factor-setup` shows the QR code or secret, verifies a code and shows the
recovery codes once.

### User Story 4 - Who to call and who pays (P2)

`emergency-contact-card` and `insurance-card` show the records the registration collects,
primary first, status and priority in words.

### User Story 5 - Forms and documents (P2)

`questionnaire` scores answers into a band the application defines; `referral-form` and
`prescription-form` submit their records with validation; `invoice-summary` shows a bill with
totals from `invoiceTotals`; `audit-log-table` lists access events, filterable and sortable.

### User Story 6 - Messaging and the waiting room (P3)

`message-thread` shows a secure conversation by day with a composer; `queue-board` shows now
serving and waiting tickets by station, numbers only.

## Requirements

- FR-001 Sixteen items, each with `variant` + `dense`, tests with accessible queries, demo,
  docs entry, registry entry, npm export, changeset; new docs categories `account` and
  `billing`.
- FR-002 Records from `medkit-utils` (Phase 6 and 7 sections); `otp-form` and
  `two-factor-setup` use the shadcn `input-otp` primitive (added 2026-12-14, pinned CLI).
- FR-003 No clinical or security claims in copy: password rules, bands and status words are
  presentation defaults the application edits.
- FR-004 Fictional data; tickets and logs never show real-looking identifiers beyond the demo.
