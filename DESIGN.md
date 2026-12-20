---
name: Code to Snippet
description: "Titanium Deck instrument faceplate: brushed warm-grey or charcoal metal, beveled edges, model-coded sections, mono spec tables, a dark recessed code display, and a single safety-orange action."
colors:
  canvas-light: "#e2e1de"
  ink-light: "#1a1b1d"
  faceplate-light: "#efeeec"
  slot-light: "#d6d5d1"
  muted-ink-light: "#55575b"
  primary-light: "#c2410c"
  on-primary-light: "#ffffff"
  secondary-light: "#d0cfcb"
  secondary-ink-light: "#1a1b1d"
  accent-light: "#f3d9cb"
  on-accent-light: "#7a2a07"
  line-light: "rgba(26,27,29,0.16)"
  input-line-light: "rgba(26,27,29,0.3)"
  fault-light: "#b42318"
  ready-light: "#1c7a3e"
  caution-light: "#f2b134"
  canvas-dark: "#141517"
  ink-dark: "#e6e6e3"
  faceplate-dark: "#1d1e21"
  slot-dark: "#292a2e"
  muted-ink-dark: "#a3a5aa"
  primary-dark: "#ff8a4c"
  on-primary-dark: "#1a0d04"
  secondary-dark: "#2e2f34"
  secondary-ink-dark: "#e6e6e3"
  accent-dark: "#3a2a20"
  on-accent-dark: "#ffd2b8"
  line-dark: "rgba(255,255,255,0.12)"
  input-line-dark: "rgba(255,255,255,0.2)"
  fault-dark: "#ff7b6e"
  ready-dark: "#5fcf86"
  caution-dark: "#f2b134"
  display-canvas: "#0f1012"
  display-gutter: "#0b0c0e"
  display-text: "#dcdcd8"
  display-muted: "#8f9299"
  syntax-key: "#9fb6d2"
  syntax-string: "#8fd3a4"
  syntax-number: "#f2b134"
  syntax-literal: "#ffd2b8"
  syntax-punct: "#a3a5aa"
  display-focus: "#ff8a4c"
typography:
  display:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(43px, 30.74px + 3.143vw, 76px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.035em"
  h1:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 24.8px + 1.333vw, 44px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  h2:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(22px, 19.77px + 0.571vw, 28px)"
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  h3:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  small:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.12em"
  mono:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "2px"
  md: "4px"
  lg: "6px"
  xl: "8px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
  "14": "56px"
  "20": "80px"
  "30": "120px"
components:
  button-primary-dark:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary-dark}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 18px"
  button-primary-light:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.on-primary-light}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 18px"
  button-secondary-dark:
    backgroundColor: "{colors.secondary-dark}"
    textColor: "{colors.secondary-ink-dark}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 18px"
  button-secondary-light:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.secondary-ink-light}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 18px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.muted-ink-light}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 12px"
  input-dark:
    backgroundColor: "{colors.slot-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 14px"
  input-light:
    backgroundColor: "{colors.slot-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 14px"
  card-faceplate-light:
    backgroundColor: "{colors.faceplate-light}"
    textColor: "{colors.ink-light}"
    rounded: "{rounded.lg}"
    padding: "24px"
  card-faceplate-dark:
    backgroundColor: "{colors.faceplate-dark}"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.lg}"
    padding: "24px"
  tab-active-light:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.on-primary-light}"
    rounded: "0"
    height: "44px"
    padding: "0 18px"
  tab-active-dark:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.on-primary-dark}"
    rounded: "0"
    height: "44px"
    padding: "0 18px"
  badge-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.sm}"
    height: "22px"
    padding: "0 8px"
  editor-display:
    backgroundColor: "{colors.display-canvas}"
    textColor: "{colors.display-text}"
    rounded: "0"
    height: "clamp(300px, 38vw, 372px)"
---

# Design System: Code to Snippet

## Overview

**Creative North Star: "Titanium Deck"**

Code to Snippet is presented as the faceplate and readout of a well-made instrument. The owner supplied the Titanium Deck design system as binding direction, and this build turns it into a working browser tool: brushed metal surfaces with a 1px vertical grain, two-tone beveled edges instead of soft drop shadows, model codes on every section and card (`CTS-100`, `CTS-200`, `CTS-120`, `CTS-130`), Geist Mono spec tables, and a recessed dark code display that stays dark in both themes like an instrument readout.

The shipped theme is **dark by default** (`class="dark"` on `<html>`), with a working light theme toggle. Light mode returns to the warm grey titanium of the source system; dark mode is charcoal titanium. Both modes use the same structure, type, spacing, and lamp colors, and the orange shown in the light and dark tokens is the only chromatic accent in the interface. Every value below mirrors `assets/styles.css`; if a value is not in the stylesheet, it does not belong in the UI.

**Key Characteristics:**

- Brushed vertical grain (`--brushed`) on the header, cards, faceplate, table wraps, footer, and mobile nav
- Two-tone bevels: white highlight on the top edge, dark line on the bottom edge
- Mono part numbers (`CTS-100` to `CTS-500`) and 2px top rules open each section
- One safety orange per view: the Download primary action, the selected reference tab, and the focus ring; lamps carry status color
- Recessed dark code display (`#0f1012`) with its own fixed palette in both themes
- Detent motion only: 60ms, 110ms, 200ms, 360ms, no spring, no bounce, no decorative scroll reveals

## Colors

Warm neutral grey metal in light mode, charcoal metal in dark mode, with safety orange as a physical indicator rather than decoration. All text pairs meet WCAG AA in both themes.

### Primary

- **Safety Orange, Light** (`#c2410c`): The Download primary button, the selected tab, focus rings, text selection, and link underlines in light mode. Text on it is `#ffffff` (5.18:1).
- **Safety Orange, Dark** (`#ff8a4c`): The same roles in dark mode. Text on it is `#1a0d04` (8.15:1).
- **Active Accent Fill, Light** (`#f3d9cb`) with **Active Accent Ink, Light** (`#7a2a07`, 7.22:1) and **Active Accent Fill, Dark** (`#3a2a20`) with **Active Accent Ink, Dark** (`#ffd2b8`, 9.90:1): Hover and selected rows in tables, the secondary button hover, and the copied state.

### Neutral

- **Titanium Canvas, Light** (`#e2e1de`): Page background in light mode.
- **Titanium Ink, Light** (`#1a1b1d`, 13.18:1 on canvas): Body text and headings in light mode.
- **Titanium Faceplate, Light** (`#efeeec`): Cards, panels, header, footer in light mode.
- **Recess Slot, Light** (`#d6d5d1`): Inputs, install note, inline code chips, hover fill.
- **Muted Ink, Light** (`#55575b`, 4.93:1 on slot, 5.54:1 on canvas): Secondary text, captions, part codes, placeholders.
- **Secondary Metal, Light** (`#d0cfcb`): Secondary button face.
- **Charcoal Canvas, Dark** (`#141517`): Page background in dark mode, the default.
- **Charcoal Ink, Dark** (`#e6e6e3`, 14.61:1 on canvas): Body text and headings in dark mode.
- **Charcoal Faceplate, Dark** (`#1d1e21`): Cards, panels, header, footer in dark mode.
- **Charcoal Slot, Dark** (`#292a2e`): Inputs, install note, inline code chips, hover fill.
- **Muted Ink, Dark** (`#a3a5aa`, 5.82:1 on slot, 7.41:1 on canvas): Secondary text, captions, part codes, placeholders.
- **Secondary Metal, Dark** (`#2e2f34`): Secondary button face.
- **Etched Line, Light** (`rgba(26,27,29,0.16)`) and **Etched Line, Dark** (`rgba(255,255,255,0.12)`): Card borders, rules, table dividers.
- **Input Line, Light** (`rgba(26,27,29,0.3)`) and **Input Line, Dark** (`rgba(255,255,255,0.2)`): Input borders.
- **Fault** (`#b42318` light, `#ff7b6e` dark): Error status text and the fault lamp.
- **Ready** (`#1c7a3e` light, `#5fcf86` dark): Ready lamp and valid state.
- **Caution** (`#f2b134`): Reserved warning token from the system; not used in current UI.

### Instrument Display (fixed in both themes)

- **Display Canvas** (`#0f1012`), **Display Gutter** (`#0b0c0e`), **Display Text** (`#dcdcd8`, 13.84:1), **Display Muted** (`#8f9299`, 6.11:1 on canvas): Editor surface, line numbers, placeholder text, status footers.
- **Syntax Key** (`#9fb6d2`), **Syntax String** (`#8fd3a4`), **Syntax Number** (`#f2b134`), **Syntax Literal** (`#ffd2b8`), **Syntax Punct** (`#a3a5aa`): JSON output highlighting; every token is at least 7.7:1 on the display canvas.
- **Display Focus** (`#ff8a4c`): 2px inset focus ring inside the dark editor, plus the caret color.

### Named Rules

**The Orange Is an Indicator Rule.** Safety orange marks one primary action (Download), the active tab, and focus; it is never used for decoration, illustration, or large fills. Lamps carry green, red, or muted grey instead.

**The One Display Rule.** The code editors are recessed dark displays in both themes. Never lighten the editor background for light mode; let the surrounding metal change while the readout stays dark.

**The Neutral Grain Rule.** The brushed grain stays neutral grey in both themes. It never takes a color tint.

## Typography

**Display Font:** Mona Sans (weights 600 and 700, `font-stretch: 100%`), self-hosted WOFF2, latin and latin-ext.
**Body Font:** Geist (weights 400 to 600), self-hosted WOFF2.
**Label and Mono Font:** Geist Mono (weights 400 and 500), self-hosted WOFF2.

Mona Sans gives the masthead and card titles a tight, machined voice; Geist runs all prose; Geist Mono is the spec-sheet voice for model numbers, labels, inputs, code, tables, part codes, and footer metadata. These three families and weights come from the owner-supplied Titanium Deck system; no other weights are loaded or used.

### Hierarchy

- **Display** (Mona Sans 700, `clamp(43px, 30.74px + 3.143vw, 76px)`, line-height 1, tracking `-0.035em`): One hero headline per page, "Plain code in. / Snippet out."
- **H1** (Mona Sans 700, `clamp(30px, 24.8px + 1.333vw, 44px)`, line-height 1.08, tracking `-0.03em`): Reserved base heading role; the masthead uses Display.
- **H2** (Mona Sans 600, `clamp(22px, 19.77px + 0.571vw, 28px)`, line-height 1.18, tracking `-0.02em`): Section headlines, capped at 16 to 24ch when paired with a copy column.
- **H3** (Mona Sans 600, 19px, line-height 1.28, tracking `-0.01em`): Card titles, step titles, and the generated filename in the editor toolbar.
- **Body** (Geist 400, 16px, line-height 1.55): Prose, capped at 62ch; the hero lede is 18px on desktop and 16px on mobile.
- **Small** (Geist 400, 14px, line-height 1.5): Card subtitles, helper copy, toggle text, paragraph copy inside sections.
- **Label** (Geist Mono 500, 11px, line-height 1.3, tracking `+0.12em`, uppercase): Part codes, section bars, faceplate keys, form labels, badges. Small and structural, never a large display face.
- **Mono** (Geist Mono 400, 13px, line-height 1.5): Spec values, footer metadata, table cell code, editor text (13px with line-height 1.65).

### Named Rules

**The Spec-Sheet Label Rule.** Mono uppercase labels are reserved for machine-facing data: part numbers, section codes, spec keys, form labels, and table headers. Prose is always Geist; it never wears mono as a costume.

## Layout

- **Container:** `max-width: 1200px`, 24px side gutters at every breakpoint.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 40, 56, 80, 120px (`--space-1` to `--space-30`). Only these steps are used, including 20px micro gaps in card footers.
- **Sections:** 96px vertical padding on desktop, 56px on mobile. The converter tool uses 8px bottom padding so the following section's 96px top padding sets the gap.
- **Masthead:** 7fr copy / 5fr faceplate, 24px gap, 80px top padding, 56px bottom padding on desktop, collapsing to one column at 960px with 56px top padding and 40px bottom padding at 640px.
- **Converter:** Section bar, then the Snippet details card with a 4-column field grid (2 columns at 1024px, 1 column at 640px), then a two-column workspace with slightly wider output (`0.94fr` input / `1.06fr` output) that collapses to one column at 960px.
- **Narrative rows:** Operating sequence, Reference tables, and FAQ use a 5fr / 7fr split (470px / 658px at 1440px) with 24px gap, collapsing to one column at 960px.
- **Header:** 64px tall, sticky on desktop with `scroll-padding-top: 80px`; static at 860px and below where the nav becomes a second full-width row with 44px links and horizontal scrolling, hidden scrollbar.
- **Editors:** Height `clamp(300px, 38vw, 372px)`, 56px line-number gutter, 13px gutter and code text, 1.65 line-height (21.45px), 16px vertical padding. Gutter scroll is synced to the editor.
- **Breakpoints:** 1024px (field grid), 960px (masthead, workspace, splits, reference head), 860px (header behavior), 640px (spacing and stacked cards), 420px (compact brand and header actions).
- **Text wrapping:** Headings use `text-wrap: balance`; body copy uses `text-wrap: pretty`; content columns cap at 62ch.

## Elevation & Depth

Depth comes from material and bevels, not ambient blur. Every raised surface carries a two-tone inset bevel (white top edge, dark bottom edge) plus a 1px etched border. Only the raised faceplate and the social image panel carry a blurred shadow. Recessed elements (inputs and the code display) use inset shadows to read as machined in, not floating.

**Shadow Vocabulary:**

- `--shadow-sm` (`0 1px 0 rgba(255,255,255,0.7) inset, 0 -1px 0 rgba(26,27,29,0.18) inset` light; `0 1px 0 rgba(255,255,255,0.08) inset, 0 -1px 0 rgba(0,0,0,0.5) inset` dark): Resting cards, header, footer, table wraps, tabs, toggle thumb, theme thumb.
- `--shadow-md` (`0 1px 0 rgba(255,255,255,0.8) inset, 0 -1px 0 rgba(26,27,29,0.22) inset, 0 6px 14px -6px rgba(26,27,29,0.28)` light; dark equivalent with `0.1 / 0.55 / 0.7`): The raised faceplate only.
- `--shadow-lg` (dark: `0 1px 0 rgba(255,255,255,0.12) inset, 0 -1px 0 rgba(0,0,0,0.6) inset, 0 32px 64px -16px rgba(0,0,0,0.85)`): Social image panel.
- Input recess: `inset 0 2px 3px rgba(0,0,0,0.12)`.
- Editor recess: `inset 0 0 0 2px var(--dt-ring)` on `:focus-within` only.
- Primary button bevel: `inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -2px 0 rgba(0,0,0,0.25)`; pressed state drops the bottom bevel and travels 2px.

**Motion:** Durations are 60ms (`--duration-instant`: toggle thumbs, switches), 110ms (`--duration-fast`: hover, focus, color, borders), 200ms (`--duration-base`: card borders, tabs), 360ms (`--duration-slow`: defined in tokens, unused in current UI). Easings are `cubic-bezier(0.2, 0, 0, 1)` (standard), `cubic-bezier(0.1, 0.9, 0.2, 1)` (out), `cubic-bezier(0.6, 0, 1, 0.8)` (in). Controls travel 2px on press and switches snap without overshoot. Under `prefers-reduced-motion: reduce` every transition is 0s and the script's hash scroll jumps instantly.

### Named Rules

**The Machined Bevel Rule.** Resting cards use the bevel-only `--shadow-sm`, never a soft drop shadow. Reserve `--shadow-md` for the single raised faceplate and `--shadow-lg` for the social image.

## Shapes

Machined metal, not soft plastic: radii top out at 8px.

- **2px (`--radius-sm`):** Badges, inline code chips.
- **4px (`--radius-md`):** Buttons, inputs, selects, tabs container, install note, mobile nav hover, brand focus target.
- **6px (`--radius-lg`):** Cards, faceplate, table wraps, logo tile inner feel.
- **8px (`--radius-xl`):** Defined for large surfaces; not used by current components.
- **9999px (`--radius-full`):** Toggle tracks and thumbs, theme switch track and thumb, 8px status lamps.
- **Square edges:** Tabs are square inside their 4px container; editor displays are edge-to-edge inside cards with no inner radius; the section rule is a 2px top border.
- **Borders and rules:** 1px `var(--border)` on cards and dividers; 1px `var(--input)` on inputs and switches; 2px `var(--foreground)` top rule on tables; 2px `var(--foreground)` top rule on section bars; 2px focus outline with 2px offset (`outline-offset: -3px` inside the tab strip, `-2px` on FAQ summaries).
- **Icons:** Inline SVG on a 24px grid, 1.75px stroke, square caps, 2px corner radii; rendered at 18px in buttons and 16px in helper notes and select chevrons.
- **Lamps:** 8px circles with a 1px dark ring (`rgba(0,0,0,0.55)`), green for ready, red for fault, muted grey for idle.

## Components

### Buttons

Machined keys with 44px height and a 2px press travel. All buttons use Mona Sans 600 at 15px, 4px radius, and `:focus-visible` 2px orange outline with 2px offset.

- **Primary (Download):** Safety orange face, `--primary-foreground` text, darker border (`color-mix(in oklab, var(--primary) 70%, black)`), top highlight and bottom bevel. Hover mixes 92% primary with white; active travels 2px and swaps to an inset dark top edge. Disabled: 45% opacity, `cursor: not-allowed`, no bevel.
- **Secondary (Copy):** `--secondary` face with `--shadow-sm`; hover uses `--accent` and `--accent-foreground`; active travels 2px and removes the shadow. Copied state keeps the accent fill and adds an accent border while the label changes to "Copied".
- **Ghost (Load example, Clear):** Transparent with `--muted-foreground` text; hover fills `--muted` with foreground text; active fills `--secondary`.
- **Sizing:** 44px min height, 18px horizontal padding (12px in the compact editor header, 14px on mobile under 420px), 8px gap to the 18px icon.

### Inputs and Select

Recessed 44px fields in Geist Mono 14px on `--muted`, with 14px padding, 1px `--input` border, 4px radius, and an inset top shadow. Hover darkens the border to `--foreground`; focus swaps to a 2px `--ring` outline drawn as `0 0 0 2px var(--background), 0 0 0 4px var(--ring)`. Labels are 11px mono uppercase with an optional Geist 12px suffix. The scope select uses `appearance: none` plus a square-cap chevron.

### Toggle and Theme Switch

The placeholder toggle is a 46×26px pill track with an 18px thumb that snaps 20px in 60ms. Checked state is high-contrast `--foreground` with a `--background` thumb, keeping orange for the primary action. The theme switch in the header is a 66×30px two-position track (sun left, moon right) with a 28×24px thumb that translates 32px in 60ms; a visible mono label reads "Dark" or "Light" and the control is a `role="switch"` with `aria-checked` reflecting dark mode. Both show focus rings on the track/toggle track.

### Cards and Faceplate

Cards use `background: var(--brushed), var(--card)`, 1px `--border`, 6px radius, `--shadow-sm`, and 24px padding (16px on mobile). Editor cards use 0 padding and clip their header, dark display, and footer. The masthead faceplate adds `--shadow-md`, a header row with lamp, a 24px mono model number, a 19px Mona Sans name, and a ruled spec list with 11px mono keys left and 13px mono values right.

### Section Bars

The signature Titanium Deck section opener: a 2px `--foreground` top rule, then one mono uppercase row with the model code (`CTS-200`, `CTS-300`, `CTS-400`, `CTS-500`), the section name in `--muted-foreground`, a 1px flexible rule, and an optional note ("Live output"). It is a structural datasheet header, not a pill badge.

### Instrument Display (Code Editors)

The input editor and output viewer are recessed dark displays that stay `#0f1012` in both themes. The 56px gutter is `#0b0c0e` with a 1px `rgba(255,255,255,0.08)` right edge and right-aligned mono line numbers. Text uses 13px Geist Mono, line-height 1.65, `tab-size: 2`; input placeholder is `#8f9299`; JSON output tokens use the syntax palette above. Focus draws a 2px `#ff8a4c` inset ring around the whole display. The empty state overlays the display to the right of the gutter with a 16px Mona Sans title and 13px muted copy.

### Editor Toolbar and Footer

The toolbar shows the part code above the title (stacked) with a status lamp beside the output part code, the filename as a truncating 19px Mona Sans title, and 44px ghost (input) or secondary plus primary (output) actions on the right. Below 420px the title and actions take separate rows. The footer is 12px mono: line and character stats with "Tab inserts 2 spaces" on the input; status text with the status lamp color and "Ctrl/⌘ + Enter to copy" on the output. Status tones: ready text is `--foreground` with a green lamp, error text is `--destructive` with a red lamp, idle text is `--muted-foreground` with a grey lamp. Text color never relies on the lamp hue alone.

### Tabs and Tables

The reference tabs are a 4px bordered strip of 44px square tabs. Idle tabs are `--card` with muted text and hover to `--muted`; the selected tab is safety orange with the primary bevel. Arrow keys, Home, and End move selection and focus. Tables sit in a brushed `--card` wrap with 6px radius, `--shadow-sm`, horizontal scroll under 560px, a 2px foreground top border, 40px mono uppercase headers, 44px rows, 1px dividers, and an accent hover row. Code inside cells is 13px mono with no chip border.

### FAQ Accordion

Native `<details>` rows with 1px dividers, 56px minimum summary height, 16px Geist 500 questions, and a 20px plus/minus icon drawn with two 2px bars (the vertical bar collapses in 110ms when open). Summary hover fills `--muted`; answers are 15px muted prose capped at 62ch.

### Header, Navigation, and Footer

The header is 64px tall with brushed `--card`, a 1px border, and `--shadow-sm`. The brand lockup pairs the 34px machined logo tile with a 16px Mona Sans name and a 10px mono `CTS-100` line. Nav links are 44px, Mona Sans 600 at 14px, muted until hovered (`--muted` fill, foreground text). The footer repeats the brand at 28px/15px and adds 12px mono meta ("Runs locally · MIT licensed") with a 2px orange-underlined link.

### Faceplate Spec and Status Lamps

The faceplate header pairs the 11px "Unit specification" label with a green 8px lamp and "Local". The model plate shows `CTS-100` in 24px Geist Mono 500 above "Snippet converter". Spec rows are 10px vertical padding with a bottom divider except the last row; at 420px and below keys stack above values.

## Do's and Don'ts

### Do:

- **Do** keep dark as the default theme (`class="dark"` on `<html>`) and persist the user's light choice in `localStorage` under `cts-theme`, applied by the inline head script before first paint.
- **Do** use safety orange (`#c2410c` light, `#ff8a4c` dark) for exactly one primary action, the active tab, focus rings, and selection.
- **Do** use `--brushed` plus `--shadow-sm` on resting cards, keeping `--shadow-md` for the single faceplate and `--shadow-lg` for the social image.
- **Do** keep the code display dark (`#0f1012`) in both themes with the fixed syntax palette.
- **Do** use Geist Mono for model numbers, section bars, part codes, form labels, specs, tables, and code, at 10 to 13px (24px only for the faceplate model number).
- **Do** keep every interactive target at 44px minimum and give every control a visible `:focus-visible` ring.
- **Do** cap radii at 8px; use 2px for badges and chips, 4px for controls, 6px for cards, and full only for pills and lamps.
- **Do** keep motion to 60ms, 110ms, 200ms, or 360ms with the three token curves and honor `prefers-reduced-motion: reduce`.

### Don't:

- **Don't** use orange for decoration, illustration, gradients, or large backgrounds.
- **Don't** lighten the editor display in light mode or give editors rounded inner corners.
- **Don't** add blurred drop shadows to resting cards or use glow effects.
- **Don't** round beyond 8px except pills, toggles, and 8px lamps; never make buttons or cards capsule-shaped.
- **Don't** set headings in lowercase-only or wide tracking; keep them tight (`-0.035em` display, `-0.02em` h2).
- **Don't** use any font weights beyond Mona Sans 600/700, Geist 400/500/600, and Geist Mono 400/500.
- **Don't** tint the brushed grain with hue; it stays neutral grey in both themes.
- **Don't** animate with spring or bounce, and don't add decorative scroll reveals; the dials are ENERGY 2 / RHYTHM 2 / MOTION 1.
- **Don't** invent statistics, testimonials, or claims; the only numbers shown are computed line and character counts and real escape examples.
