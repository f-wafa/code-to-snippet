# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who want to reuse a piece of code as a snippet in VS Code, Sublime Text, JetBrains IDEs, or Neovim (LuaSnip). They arrive with plain code in hand and want it installed as a working snippet without hand-escaping snippet syntax or leaving the browser.

## Product Purpose

Code to Snippet converts plain code into a ready-to-use snippet file in the browser for four editors: VS Code `.code-snippets` JSON, Sublime Text `.sublime-snippet` XML, JetBrains live template `.xml`, and Neovim LuaSnip `.lua`. Success is a correct, escaped snippet for the chosen format that can be copied or downloaded in one pass.

## Positioning

Everything runs client-side: no upload, no account, no build step. The converter applies each format's `$` and `\` rules, with an optional placeholder-preserving mode, and returns copy-ready file text or a downloadable file with the right extension. Constructs a format cannot represent are kept as literal text and reported as notes under the output instead of being silently dropped.

## Operating Context

Used in a browser tab alongside the user's editor. The user pastes code, sets a name, prefix trigger, optional description, and language scope, picks the output format, chooses whether placeholders (`$1`, `${1:name}`) stay live, then copies the output or downloads the file. Installation happens in the editor: VS Code user snippets, Sublime Text `Packages/User`, JetBrains live template import, or LuaSnip's `from_lua` loader; the page's Formats reference tab lists each path.

## Capabilities and Constraints

Confirmed in the existing implementation and README:

- Live conversion to four formats with prefix/trigger, body, optional description, and optional scope handling per format.
- Literal `$` and `\` escaping for each engine; optional "Keep placeholders" preserves tab stops, choices, and known variables. JetBrains uses `$P1$` variables, `$END$`, and `$$` for a literal dollar.
- Format notes when a construct is unsupported (for example JetBrains choice placeholders, variables outside a target's supported set, or unmapped Sublime Text scopes for Vue and Svelte).
- Language scope selector, generated output filename, line numbers, syntax-highlighted JSON output, plain text for XML and Lua.
- Copy, download, sample loader, clear input, and keyboard shortcuts (`Tab` inserts two spaces in the editor, `Ctrl/⌘ + Enter` copies).
- Pure conversion core in `assets/convert.js`, shared by the page and a zero-dependency Node test suite (`npm test`).
- Fully client-side, dependency-free static site.
- English interface; product name stays "Code to Snippet" (owner confirmation, 2026-12-20).
- Theme: dark by default with a working light mode toggle persisted on the device (owner decision, 2026-12-20).
- No analytics, accounts, or uploads.

## Brand Commitments

- Name: Code to Snippet.
- Interface language: English.
- Binding visual direction: the "Titanium Deck" design system supplied by the owner, recorded in `DESIGN.md`.
- Shipped theme default: dark, with a fully working light mode toggle.

## Evidence on Hand

- Working converter logic in `assets/convert.js` and UI behavior in `assets/app.js`.
- Node test suite in `tests/convert.test.js` covering all four formats.
- Existing page copy in `index.html`, including the product-specific FAQ answers.
- README notes on escaping behavior and installation for each editor.
- Existing logo mark, favicon, OG template, and social image to replace.
- No testimonials, user counts, benchmarks, or commercial claims exist, and none may be invented.

## Product Principles

- Conversion happens locally and immediately; the interface never implies a network round trip.
- The generated snippet file is the product; controls stay out of its way.
- Escaping and placeholder behavior stay explicit and inspectable.
- One visual language across the site, logo, social image, and preview images.

## Accessibility & Inclusion

- Keyboard operability with visible focus states, native controls, a skip link, 44px tap targets, WCAG AA contrast in both themes, and reduced-motion support.
