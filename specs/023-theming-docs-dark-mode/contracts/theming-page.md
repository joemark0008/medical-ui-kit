# Contract: Theming page (`/docs/theming`)

Sections, in order, each with an `h2` and an id for anchors:

1. `#layers` Two token layers (shadcn base tokens; `medkit-theme` status tokens)
2. `#colours` Overriding colours (snippet: `:root` / `.dark` overrides of `--primary`, `--medkit-critical`)
3. `#fonts` Fonts (snippet: `@theme inline { --font-sans; --font-mono }` + loading a font)
4. `#radius` Radius scale (table of `--radius-*` with what uses each; snippet overriding)
5. `#dark-mode` Dark mode (`.dark` on `<html>`, the `@custom-variant`, the site's own toggle as example)
6. `#npm` npm `theme.css` vs the registry item (when to import which)
7. `#tokens` Token reference table: Token | Role | Light | Dark, swatches on both values, grouped
   by layer; a note repeating the non-colour-cue rule.

Every snippet renders through `CodeBlock` (copy button labelled "Copy code" / "Copied").

Links to the page: components sidebar Getting started (Installation, Theming, Brand), header
nav entry "Theming", and the Installation page's theme step ("…to change the colours and
fonts, see Theming").
