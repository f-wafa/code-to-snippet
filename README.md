![Built with AI assistance](https://img.shields.io/badge/%F0%9F%A4%96-Built%20with%20AI%20assistance-121214?style=flat-square&labelColor=f0a03c)

# code-to-snippet

Live site: **https://f-wafa.github.io/code-to-snippet/**

Convert plain code into a VS Code snippet, right in the browser.

Paste your code, set a name, prefix, description, and language scope, then copy the generated
JSON or download a ready-to-use `.code-snippets` file. No build step, no dependencies, no uploads.

## Preview

### Dark theme (default)

![Code to Snippet in the dark Titanium Deck theme](assets/preview-dark.png)

### Light theme

![Code to Snippet in the light theme](assets/preview-light.png)

## Features

- Live conversion to the VS Code snippet JSON format
- Escapes literal `$` and `\` characters so code such as jQuery, PHP, regex, and template
  literals keeps working
- Optional support for VS Code placeholders: `$1`, `${1:name}`, `${1|a,b|}`, `$TM_FILENAME`, ...
- Language scope selector and a sensible output file name
- Syntax-highlighted output, line numbers, copy, and download
- Keyboard friendly: `Tab` inserts two spaces, `Ctrl/⌘ + Enter` copies, and the reference tabs
  support arrow keys, `Home`, and `End`
- Dark theme by default with a light theme toggle; the choice is saved on the device
- Responsive, dependency-free, and fully client-side

### Installing a generated snippet in VS Code

1. Copy the JSON or download the `.code-snippets` file.
2. In VS Code, open the Command Palette and run **Preferences: Configure User Snippets**.
3. Paste the JSON into an existing snippet file, or add the downloaded file to your snippets
   folder.
4. Type the prefix in an editor and press `Tab` to expand it.

## How escaping works

VS Code treats `$` as snippet syntax. By default, the converter keeps real tab stops and
variables (`$1`, `${1:name}`, `$TM_FILENAME`) and escapes everything else:

| Plain code | Snippet body |
| --- | --- |
| `$('.item')` | `\$('.item')` |
| `${name}` | `\${name}` |
| `$1` | `$1` (tab stop) |

Turn off **Keep VS Code placeholders** to escape every dollar sign.

## Design

The interface uses the Titanium Deck design system: brushed warm-grey metal (light) and
charcoal metal (dark), two-tone bevels, mono part numbers, mono spec tables, and safety orange
reserved for the primary action and active states. The code editors are recessed dark
instrument displays in both themes. Tokens and component rules live in
[`DESIGN.md`](DESIGN.md); the product brief is in [`PRODUCT.md`](PRODUCT.md).

Fonts are self-hosted in `assets/fonts/`: Mona Sans, Geist, and Geist Mono (SIL Open Font
License 1.1).

## Project structure

```text
index.html              Markup, meta tags, and the theme bootstrap script
assets/styles.css       Titanium Deck tokens, components, dark and light themes
assets/app.js           Conversion logic, theme switch, reference tabs, and UI behavior
assets/fonts/           Self-hosted WOFF2 files (Mona Sans, Geist, Geist Mono)
assets/logo.svg         Logo mark (header, footer, social image)
favicon.svg             Site icon
assets/preview-dark.png    README preview, dark theme (1440×1400)
assets/preview-light.png   README preview, light theme (1440×1400)
assets/og-image.png     1200×630 social preview image
tools/og-template.html  Source layout for the social image
tools/generate-og.js    Renders the social image with headless Edge/Chrome
server.js               Tiny static dev server (no dependencies)
DESIGN.md               Design system tokens and component rules
PRODUCT.md              Product brief and constraints
```

## Regenerating the social image

`assets/og-image.png` is generated from `tools/og-template.html` at 1200×630 using a
locally installed Edge or Chrome, so no npm dependencies are required:

```bash
node tools/generate-og.js
```

The script finds the browser automatically and verifies the output size. Edit the HTML
template (headline, logo, colors, code sample) and run it again after a rebrand.

## License

MIT
