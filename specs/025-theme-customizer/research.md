# Research: Theme customizer

- **State in the URL**: TanStack Router `validateSearch` + `navigate({ search, replace: true })`
  gives typed, shareable state without history spam. Alternative (React state + manual
  `history.replaceState`) duplicates what the router does.
- **Preview without an iframe**: inline CSS custom properties on a wrapper override the
  `:root` values for everything inside, because Tailwind's colour utilities resolve
  `var(--color-x)` → `var(--x)` at use time. Chosen over an iframe (would need messaging and
  a route). Dark inside the preview: a local `dark` class on the wrapper, since the dark
  variant is `&:is(.dark *)`.
- **Applying to the site before first paint**: the inline script cannot derive colours, so
  the stored value carries the generated CSS; the script injects it into a `<style>` element.
  Risk considered: the CSS is the user's own stored text, same origin, cannot run code.
- **Colour maths**: HSL is enough for tints and shades of one hue; perceptual spaces would be
  better but add code for little gain on a starting-point tool. Contrast uses WCAG 2 luminance
  like the preset tests.
- **Controls**: `ToggleGroup` for enumerations (3–4 options) and a native colour input next
  to a hex `Input`; no new shadcn primitive needed.
