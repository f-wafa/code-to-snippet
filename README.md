![Built with AI assistance](https://img.shields.io/badge/%F0%9F%A4%96-Built%20with%20AI%20assistance-121214?style=flat-square&labelColor=f0a03c)

# code-to-snippet

Live site: **https://f-wafa.github.io/code-to-snippet/**

Convert plain code into a ready-to-use snippet for VS Code, Sublime Text, JetBrains IDEs, or
Neovim (LuaSnip), right in the browser.

Paste your code, set a name, prefix, description, language scope, and output format, then copy
the generated file text or download it with the right extension. No build step, no dependencies,
no uploads.

## Preview

### Dark theme (default)

![Code to Snippet in the dark Titanium Deck theme](assets/preview-dark.png)

### Light theme

![Code to Snippet in the light theme](assets/preview-light.png)

## Features

- Four output formats from one converter:
  - **VS Code** — `.code-snippets` JSON (default)
  - **Sublime Text** — `.sublime-snippet` XML with a CDATA body
  - **JetBrains IDEs** — `.xml` live template with `$P1$`-style variables
  - **Neovim (LuaSnip)** — `.lua` file using `parse_snippet`
- Escapes literal `$` and `\` characters for each editor, so code such as jQuery, PHP, regex,
  and template literals keeps working
- Optional support for placeholders: `$1`, `${1:name}`, `${1|a,b|}`, `$TM_FILENAME`, ...
- Format notes under the output when a construct cannot be represented by the chosen editor
  (for example, JetBrains live templates have no choice placeholders)
- Language scope selector and a sensible output file name for every format
- Syntax-highlighted JSON output, line numbers, copy, and download
- Keyboard friendly: `Tab` inserts two spaces, `Ctrl/⌘ + Enter` copies, and the reference tabs
  support arrow keys, `Home`, and `End`
- Dark theme by default with a light theme toggle; the choice is saved on the device
- Responsive, dependency-free, and fully client-side
- Zero-dependency test suite for the conversion core (`npm test`)

## Output formats at a glance

| Format | File | Placeholders | Literal `$` in code | Variables |
| --- | --- | --- | --- | --- |
| VS Code | `.code-snippets` | `$1`, `${1:name}`, `${1\|a,b\|}`, `$0` | `\$` | All 31 VS Code variables |
| Sublime Text | `.sublime-snippet` | Same as VS Code | `\$` | `TM_*` subset supported by Sublime Text |
| JetBrains IDEs | `.xml` | `$P1$`, `$P2$`, ... and `$END$` | `$$` | Filename, path, line, clipboard, and common date parts |
| Neovim LuaSnip | `.lua` | Same as VS Code | `\$` | `TM_*` variables supported by LuaSnip |

Backslashes are doubled in every format. Unknown or unsupported variables, JetBrains choice
placeholders, and unmapped Sublime Text scopes (Vue, Svelte) are kept as literal text and listed
in the format notes under the output. JetBrains live template contexts use a conservative map
(`JAVA_SCRIPT`, `TYPESCRIPT`, `HTML`, `CSS`, `SQL`, `JAVA_CODE`) with `OTHER` as the fallback.

## Installing a generated snippet

### VS Code

1. Select **VS Code (.code-snippets)** as the format, then copy the JSON or download the file.
2. Open the Command Palette and run **Preferences: Configure User Snippets**.
3. Paste the JSON into an existing snippet file, or add the downloaded file to your snippets
   folder.
4. Type the prefix in an editor and press `Tab` to expand it.

### Sublime Text

1. Select **Sublime Text (.sublime-snippet)** and download the file (or copy the XML).
2. Open **Preferences → Browse Packages** and save the file in `Packages/User`.
3. Type the prefix and press `Tab` to expand the snippet. The `<scope>` tag limits it to the
   selected language; "All languages" omits the tag.

### JetBrains IDEs

1. Select **JetBrains IDEs (.xml)** and download the file.
2. Open **Settings → Editor → Live Templates**, choose the gear menu, and import the XML file
   (or copy it into the IDE's templates folder).
3. Enable the **Code to Snippet** group and the language contexts that fit your project. Type the
   prefix and press `Tab`.

### Neovim (LuaSnip)

1. Select **Neovim – LuaSnip (.lua)** and save the file in a snippets folder.
2. Load it with LuaSnip's Lua loader, for example:

   ```lua
   require("luasnip.loaders.from_lua").load({ paths = "~/.config/nvim/luasnip" })
   ```

3. The file returns a list of snippets built with `parse_snippet`, with `trim_empty = false` and
   `dedent = false` so blank lines and indentation survive.

## How escaping works

Every snippet engine treats `$` as snippet syntax. By default, the converter keeps real tab stops
and variables (`$1`, `${1:name}`, `$TM_FILENAME`) and escapes everything else. VS Code, Sublime
Text, and LuaSnip use the TextMate/LSP style:

| Plain code | Snippet body |
| --- | --- |
| `$('.item')` | `\$('.item')` |
| `${name}` | `\${name}` |
| `$1` | `$1` (tab stop) |

JetBrains live templates use `$` for their own syntax, so a literal dollar is written `$$` and
reserved variables use `$NAME$`:

| Plain code | Live template value |
| --- | --- |
| `$('.item')` | `$$('.item')` |
| `$1` | `$P1$` (with a `P1` variable) |
| `$0` | `$END$` |
| `$TM_FILENAME` | `$V_TM_FILENAME$` (`fileName()`) |

Turn off **Keep placeholders** to treat every `$` as literal text in every format.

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
assets/convert.js       Pure conversion core for all four formats (browser global + CommonJS)
assets/app.js           DOM wiring: state, rendering, copy, download, theme, tabs
tests/convert.test.js   Node test suite for assets/convert.js (node --test)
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

## Testing

The conversion core is tested with Node's built-in test runner. There is nothing to install:

```bash
npm test
```

The suite covers VS Code golden output (byte-identical to the original converter), Sublime Text
CDATA and scope mapping, JetBrains variable/XML escaping, LuaSnip long-bracket output, and
warnings for constructs a target cannot represent. Node 20 or newer is required.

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
