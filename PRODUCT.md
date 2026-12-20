# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers who use VS Code and want to reuse a piece of code as a snippet. They arrive with plain code in hand and want it installed as a working snippet without hand-escaping JSON or leaving the browser.

## Product Purpose

Code to Snippet converts plain code into a ready-to-use VS Code `.code-snippets` JSON file in the browser. Success is a correct, escaped snippet that can be copied or downloaded in one pass.

## Positioning

Everything runs client-side: no upload, no account, no build step. The converter handles VS Code's `$` and `\` escaping rules, with an optional placeholder-preserving mode, and returns copy-ready JSON or a downloadable `.code-snippets` file.

## Operating Context

Used in a browser tab alongside VS Code. The user pastes code, sets a name, prefix trigger, optional description, and language scope, chooses whether VS Code placeholders (`$1`, `${1:name}`) stay live, then copies the JSON or downloads the `.code-snippets` file. Installation happens in VS Code through the Command Palette's "Preferences: Configure User Snippets" flow or by placing the file in the snippets folder.

## Capabilities and Constraints

Confirmed in the existing implementation and README:

- Live conversion to VS Code snippet JSON with prefix, body, optional description, and optional scope.
- Literal `$` and `\` escaping; optional "Keep VS Code placeholders" preserves tab stops, choices, and known VS Code variables.
- Language scope selector, generated output filename, syntax-highlighted output with line numbers.
- Copy, download, sample loader, clear input, and keyboard shortcuts (`Tab` inserts two spaces in the editor, `Ctrl/⌘ + Enter` copies).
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

- Working converter logic and UI behavior in `assets/app.js`.
- Existing page copy in `index.html`, including the four product-specific FAQ answers.
- README notes on escaping behavior and installation.
- Existing logo mark, favicon, OG template, and social image to replace.
- No testimonials, user counts, benchmarks, or commercial claims exist, and none may be invented.

## Product Principles

- Conversion happens locally and immediately; the interface never implies a network round trip.
- The generated snippet file is the product; controls stay out of its way.
- Escaping and placeholder behavior stay explicit and inspectable.
- One visual language across the site, logo, social image, and preview images.

## Accessibility & Inclusion

- Keyboard operability with visible focus states, native controls, a skip link, 44px tap targets, WCAG AA contrast in both themes, and reduced-motion support.
