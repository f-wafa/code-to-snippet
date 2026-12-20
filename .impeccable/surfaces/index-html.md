---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface brief: index.html

## Scope

The complete single-page Code to Snippet site: header, masthead, converter workspace, operating sequence, reference tables, FAQ, footer, plus brand assets (logo, favicon), social image, and preview images.

## Mode

Operate. The visitor arrives to convert code into a VS Code snippet and leave with the file.

## Audience

VS Code users with plain code in hand, working in a browser tab beside their editor.

## Job

Paste code, set name, prefix, optional description and scope, choose placeholder handling, then copy the JSON or download the `.code-snippets` file. Secondary jobs: understand the install path and check placeholder/escaping behavior.

## Proof

The working converter itself, the real escaping rules, the VS Code install path, and the four product-specific FAQ answers already in the repo. No testimonials, counts, or benchmarks exist.

## Constraints

- Static HTML/CSS/JS, no dependencies, English UI, product name "Code to Snippet".
- Dark theme by default; light mode toggle fully functional and persisted.
- Preserve every existing converter behavior and keyboard shortcut.
- Pinned direction: Titanium Deck (owner-supplied system, now recorded in `DESIGN.md`).

## Design Read

Reading this as: in-browser developer converter (Operate) for VS Code users, in the Titanium Deck hardware spec-sheet language, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

## Direction contract

**THESIS:** A browser snippet converter presented as a machined titanium instrument: a spec-sheet masthead, a console-like converter, and ruled reference tables. It refuses the generic SaaS hero with gradient blobs and a template card grid.

**OWN-WORLD:** Titanium Deck materials and tokens: warm grey brushed metal (light) and charcoal brushed metal (dark), two-tone bevels, 2px to 8px machined radii, Mona Sans headings over Geist text and Geist Mono part numbers, and safety orange held for the one primary action and active modes. Signature motif: mono model numbers (CTS-100, CTS-120, CTS-200) and a recessed dark instrument display that holds the code editors in both themes.

**STORY:** The visitor sees a precise local tool, reads what goes in and what comes out on the faceplate, pastes code, sees the escaped VS Code JSON update live, copies or downloads it, then learns the install path and checks placeholder behavior.

**FIRST VIEWPORT:** A 64px brushed-metal header with the logo lockup, three section links, and a two-position day/night switch. Below, a 12-column masthead: the h1 "Plain code in. Snippet out." at display scale in the left seven columns with a short lede, and a raised "Unit specification" faceplate carrying model CTS-100 and four real spec rows in the right five columns. The converter follows immediately: a section strip, a four-field Snippet details card, and the tops of the two side-by-side editor cards, with the orange "Download" action in the output header.

**FORM:** Pinned direction, the owner supplied the full Titanium Deck system and asked for the rebuild to reference it for DESIGN.md and delete the source brief afterwards. `seed: none (pinned)`. No direction roll or decision page; the world is whole and committed.

**FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance".

## Open decisions

None. Theme default (dark plus light toggle), product name, and UI language were confirmed by the owner before building.
