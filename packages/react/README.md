# @joemark0008/medkit

Medical UI components for React, built on [shadcn/ui](https://ui.shadcn.com): patient banner,
patient table and vitals card, as an npm package.

Prefer owning the source? The same components are a shadcn registry (`@medkit`), see
https://medical-ui-kit.joemarkgimeno.com/docs/installation. This package is for projects that
want a dependency instead.

## Install

```sh
npm install @joemark0008/medkit
```

React 19 is a peer dependency.

## Styles

```css
/* your global CSS */
@import '@joemark0008/medkit/styles.css'; /* component utilities, no reset */
@import '@joemark0008/medkit/theme.css'; /* optional: default light/dark tokens */
/* or a preset instead of theme.css: themes/teal.css, navy.css, warm.css, slate.css */
```

`styles.css` resolves colours through the shadcn CSS variables (`--background`, `--primary`,
`--medkit-normal`, ...). If your project already has a shadcn theme, skip `theme.css` and add
the `medkit-theme` registry item (or define the six `--medkit-*` variables) instead.

## Use

```tsx
import { PatientBanner, PatientTable, VitalsCard } from '@joemark0008/medkit'

;<VitalsCard
  takenAt="2026-12-12T08:30:00Z"
  vitals={[
    { kind: 'bloodPressure', value: { systolic: 148, diastolic: 92 } },
    { kind: 'heartRate', value: 104 },
    { kind: 'spo2', value: 89 },
  ]}
/>
```

Every export, prop and helper is documented at https://medical-ui-kit.joemarkgimeno.com.

## Disclaimer

MedKit is a user-interface library, not a medical device. Reference ranges are presentation
defaults you must validate for your setting.

MIT licensed.
