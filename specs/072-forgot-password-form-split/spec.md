# Feature Specification: Forgot Password Form (split)

**Feature**: `072-forgot-password-form-split` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - A branded forgot-password page (P1)

A product team builds its forgot-password page as a full page: the product's name, tagline and an
optional picture in a brand panel on one side, the forgot-password form on the other, matching the
split sign-in page (`login-form-split`).

**Acceptance**: the brand panel is a complementary landmark named after the product with the
tagline, free content and a bottom line; the form sits in the main landmark and behaves exactly
like `forgot-password-form` (same fields, validation, states and `onSubmit` values).

### User Story 2 - Fit the page (P2)

A developer picks the panel look (primary, muted, outlined), dense, and the panel side. On a
narrow screen the panel hides and the brand name shows above the form.

### Edge Cases

- No tagline, children or aside: the panel shows the name only. The image is decorative.

## Requirements

- **FR-001** Renders `ForgotPasswordForm` itself with the caller's props (`variant="plain"`), so behaviour
  never drifts from the base.
- **FR-002** Reuses `LoginFormSplitPanel`/`LoginFormSplitMain` and `loginFormSplitLooks` from
  `login-form-split`.
- **FR-003** `variant` (default/plain/outline) from exported `forgotPasswordFormSplitVariants`, `dense`,
  `data-variant` on the root; `className` and the rest forwarded to the root `div`.
- **FR-004** Docs: lives on the Forgot Password Form page (`designOf: 'forgot-password-form'`, design "Split").

## Success Criteria

- **SC-001** The same flow tests as the base pass through the split page.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base form keeps its look; it is labelled design "Card".
