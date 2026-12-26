/* ------------------------------------------------------------------
   Code to Snippet: conversion core
   Pure functions shared by the browser app and the Node tests.
   No DOM, no storage, no network.
------------------------------------------------------------------ */

(function initSnippetConvert(root, factory) {
  "use strict";

  const api = factory();

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.SnippetConvert = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function createSnippetConvert() {
  "use strict";

  const BACKSLASH = "\\";
  const TARGETS = ["vscode", "sublime", "jetbrains", "luasnip"];

  const TARGET_INFO = {
    vscode: { extension: ".code-snippets", mime: "application/json" },
    sublime: { extension: ".sublime-snippet", mime: "application/xml" },
    jetbrains: { extension: ".xml", mime: "application/xml" },
    luasnip: { extension: ".lua", mime: "text/x-lua" },
  };

  // Variables VS Code understands inside a snippet body.
  const VS_CODE_VARIABLES = new Set([
    "TM_SELECTED_TEXT",
    "TM_CURRENT_LINE",
    "TM_CURRENT_WORD",
    "TM_LINE_INDEX",
    "TM_LINE_NUMBER",
    "TM_FILENAME",
    "TM_FILENAME_BASE",
    "TM_DIRECTORY",
    "TM_FILEPATH",
    "RELATIVE_FILEPATH",
    "CLIPBOARD",
    "WORKSPACE_NAME",
    "WORKSPACE_FOLDER",
    "CURRENT_YEAR",
    "CURRENT_YEAR_SHORT",
    "CURRENT_MONTH",
    "CURRENT_MONTH_NAME",
    "CURRENT_MONTH_NAME_SHORT",
    "CURRENT_DATE",
    "CURRENT_DAY_NAME",
    "CURRENT_DAY_NAME_SHORT",
    "CURRENT_HOUR",
    "CURRENT_MINUTE",
    "CURRENT_SECOND",
    "CURRENT_SECONDS_UNIX",
    "CURRENT_TIMEZONE_OFFSET",
    "RANDOM",
    "RANDOM_HEX",
    "UUID",
    "BLOCK_COMMENT_START",
    "BLOCK_COMMENT_END",
    "LINE_COMMENT",
  ]);

  // Variables Sublime Text resolves in snippet content.
  const SUBLIME_VARIABLES = new Set([
    "TM_SELECTED_TEXT",
    "TM_CURRENT_LINE",
    "TM_CURRENT_WORD",
    "TM_DIRECTORY",
    "TM_FILENAME",
    "TM_FILEPATH",
    "TM_LINE_INDEX",
    "TM_LINE_NUMBER",
  ]);

  // Variables LuaSnip resolves in LSP-style snippets (all TM_* variables).
  const LUASNIP_VARIABLES = new Set([
    "TM_SELECTED_TEXT",
    "TM_CURRENT_LINE",
    "TM_CURRENT_WORD",
    "TM_LINE_INDEX",
    "TM_LINE_NUMBER",
    "TM_FILENAME",
    "TM_FILENAME_BASE",
    "TM_DIRECTORY",
    "TM_FILEPATH",
  ]);

  // VS Code language id -> Sublime Text scope selector.
  const SUBLIME_SCOPES = {
    javascript: "source.js",
    javascriptreact: "source.js",
    typescript: "source.ts",
    typescriptreact: "source.tsx",
    html: "text.html.basic",
    css: "source.css",
    scss: "source.scss",
    json: "source.json",
    markdown: "text.html.markdown",
    python: "source.python",
    php: "source.php",
    ruby: "source.ruby",
    go: "source.go",
    rust: "source.rust",
    java: "source.java",
    c: "source.c",
    cpp: "source.c++",
    csharp: "source.cs",
    shellscript: "source.shell",
    powershell: "source.powershell",
    sql: "source.sql",
    yaml: "source.yaml",
    dart: "source.dart",
    kotlin: "source.kotlin",
    swift: "source.swift",
    lua: "source.lua",
    r: "source.r",
    graphql: "source.graphql",
    dockerfile: "source.dockerfile",
    plaintext: "text.plain",
  };

  // VS Code language id -> JetBrains live template context id.
  // Anything not listed falls back to OTHER instead of guessing.
  const JETBRAINS_CONTEXTS = {
    javascript: "JAVA_SCRIPT",
    javascriptreact: "JAVA_SCRIPT",
    typescript: "TYPESCRIPT",
    typescriptreact: "TYPESCRIPT",
    html: "HTML",
    css: "CSS",
    scss: "CSS",
    sql: "SQL",
    java: "JAVA_CODE",
  };

  // VS Code variables with a JetBrains live template expression equivalent.
  const JETBRAINS_VARIABLES = {
    TM_FILENAME: "fileName()",
    TM_FILEPATH: "filePath()",
    TM_LINE_NUMBER: "lineNumber()",
    CLIPBOARD: "clipboard()",
    CURRENT_YEAR: 'date("yyyy")',
    CURRENT_MONTH: 'date("MM")',
    CURRENT_DATE: 'date("dd")',
    CURRENT_HOUR: 'date("HH")',
    CURRENT_MINUTE: 'date("mm")',
    CURRENT_SECOND: 'date("ss")',
  };

  /* ----------------------------------------------------------------
     Placeholder detection (shared with the original VS Code logic)
  ---------------------------------------------------------------- */

  function findClosingBrace(text, start) {
    let depth = 1;
    for (let i = start; i < text.length; i += 1) {
      const ch = text[i];
      if (ch === BACKSLASH) {
        i += 1;
        continue;
      }
      if (ch === "{") {
        depth += 1;
      } else if (ch === "}") {
        depth -= 1;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function variableNameFromInner(inner) {
    // ${TM_FILENAME}, ${TM_FILENAME/(.*)/x/}, ${CLIPBOARD:...}
    const match = /^([A-Z][A-Z0-9_]*)/.exec(inner);
    if (!match || !VS_CODE_VARIABLES.has(match[1])) return null;
    const next = inner[match[1].length];
    if (next === undefined || next === ":" || next === "/" || next === "|") return match[1];
    return null;
  }

  function isSnippetPlaceholder(inner) {
    // ${1}, ${1:default}, ${1|a,b|}
    if (/^\d+/.test(inner)) return true;
    return variableNameFromInner(inner) !== null;
  }

  /* ----------------------------------------------------------------
     VS Code
  ---------------------------------------------------------------- */

  /**
   * Turn one line of plain code into snippet body text.
   * Literal backslashes are doubled and non-syntax dollars escaped,
   * because VS Code would otherwise interpret them.
   */
  function toSnippetText(line, keepPlaceholders) {
    let out = "";

    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];

      if (ch === BACKSLASH) {
        if (line[i + 1] === "$") {
          // Plain code contains "\$": keep both characters.
          out += BACKSLASH + BACKSLASH + BACKSLASH + "$";
          i += 1;
        } else {
          out += BACKSLASH + BACKSLASH;
        }
        continue;
      }

      if (ch !== "$") {
        out += ch;
        continue;
      }

      if (!keepPlaceholders) {
        out += BACKSLASH + "$";
        continue;
      }

      if (line[i + 1] === "{") {
        const end = findClosingBrace(line, i + 2);
        if (end !== -1 && isSnippetPlaceholder(line.slice(i + 2, end))) {
          out += line.slice(i, end + 1);
          i = end;
          continue;
        }
        out += BACKSLASH + "$";
        continue;
      }

      const digits = /^\d+/.exec(line.slice(i + 1));
      if (digits) {
        out += "$" + digits[0];
        i += digits[0].length;
        continue;
      }

      const variable = /^[A-Z][A-Z0-9_]*/.exec(line.slice(i + 1));
      if (variable && VS_CODE_VARIABLES.has(variable[0])) {
        out += "$" + variable[0];
        i += variable[0].length;
        continue;
      }

      out += BACKSLASH + "$";
    }

    return out;
  }

  function emitVsCode(input, lines) {
    const body = lines.map((line) => toSnippetText(line, input.keepPlaceholders));
    const snippet = { prefix: input.prefix, body };
    if (input.description) snippet.description = input.description;
    if (input.scope) snippet.scope = input.scope;

    // Null prototype so a snippet named "__proto__" is still written as a key.
    const file = Object.create(null);
    file[input.name] = snippet;
    return `${JSON.stringify(file, null, 2)}\n`;
  }

  /* ----------------------------------------------------------------
     Warnings
  ---------------------------------------------------------------- */

  function createWarner() {
    const seen = new Set();
    const list = [];
    return {
      add(code, construct, message) {
        const key = `${code}\u0000${construct}`;
        if (seen.has(key)) return;
        seen.add(key);
        list.push({ code, construct, message });
      },
      list,
    };
  }

  /* ----------------------------------------------------------------
     XML helpers
  ---------------------------------------------------------------- */

  function escapeXmlText(value) {
    return value.replace(/[&<>]/g, (ch) => {
      if (ch === "&") return "&amp;";
      if (ch === "<") return "&lt;";
      return "&gt;";
    });
  }

  const XML_ATTR_ENTITIES = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "\n": "&#10;",
    "\t": "&#9;",
    "\r": "&#13;",
  };

  function escapeXmlAttr(value) {
    return value.replace(/[&<>"\n\t\r]/g, (ch) => XML_ATTR_ENTITIES[ch]);
  }

  /* ----------------------------------------------------------------
     Sublime Text and Neovim (LuaSnip): TextMate/LSP-style bodies
  ---------------------------------------------------------------- */

  function toTextMateLine(line, keepPlaceholders, options) {
    const escapeDollar = () => BACKSLASH + "$";
    const escapeBackslash = () => BACKSLASH + BACKSLASH;
    let out = "";

    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];

      if (ch === BACKSLASH) {
        if (line[i + 1] === "$") {
          // Plain code contains "\$": keep both characters literally.
          out += escapeBackslash() + escapeDollar();
          i += 1;
        } else {
          out += escapeBackslash();
        }
        continue;
      }

      if (ch !== "$") {
        out += ch;
        continue;
      }

      if (!keepPlaceholders) {
        out += escapeDollar();
        continue;
      }

      if (line[i + 1] === "{") {
        const end = findClosingBrace(line, i + 2);
        if (end !== -1) {
          const inner = line.slice(i + 2, end);
          const raw = line.slice(i, end + 1);
          if (/^\d+/.test(inner)) {
            out += raw;
            i = end;
            continue;
          }
          const variable = variableNameFromInner(inner);
          if (variable) {
            if (options.variables.has(variable)) {
              out += raw;
              i = end;
            } else {
              options.warnUnsupportedVariable(`$${variable}`);
              out += escapeDollar();
            }
            continue;
          }
        }
        out += escapeDollar();
        continue;
      }

      const digits = /^\d+/.exec(line.slice(i + 1));
      if (digits) {
        out += "$" + digits[0];
        i += digits[0].length;
        continue;
      }

      const word = /^([A-Z][A-Z0-9_]*)/.exec(line.slice(i + 1));
      if (word && VS_CODE_VARIABLES.has(word[1])) {
        if (options.variables.has(word[1])) {
          out += "$" + word[1];
          i += word[1].length;
        } else {
          options.warnUnsupportedVariable(`$${word[1]}`);
          out += escapeDollar();
        }
        continue;
      }

      out += escapeDollar();
    }

    return out;
  }

  function emitSublime(input, lines, warner) {
    let sublimeScope = null;
    if (input.scope) {
      sublimeScope = SUBLIME_SCOPES[input.scope] || null;
      if (!sublimeScope) {
        warner.add(
          "unmapped-scope",
          input.scope,
          `No Sublime Text scope is mapped for "${input.scope}"; the <scope> tag was omitted so the snippet works in every file type.`,
        );
      }
    }

    const body = lines
      .map((line) =>
        toTextMateLine(line, input.keepPlaceholders, {
          variables: SUBLIME_VARIABLES,
          warnUnsupportedVariable: (token) =>
            warner.add(
              "unsupported-variable",
              token,
              `${token} is not available in Sublime Text; kept as literal text.`,
            ),
        }),
      )
      .join("\n")
      .replace(/\]\]>/g, "]]$NOT_DEFINED>");

    const out = [
      "<snippet>",
      `  <content><![CDATA[${body}]]></content>`,
      `  <tabTrigger>${escapeXmlText(input.prefix)}</tabTrigger>`,
    ];
    if (sublimeScope) out.push(`  <scope>${escapeXmlText(sublimeScope)}</scope>`);
    if (input.description) out.push(`  <description>${escapeXmlText(input.description)}</description>`);
    out.push("</snippet>");
    return `${out.join("\n")}\n`;
  }

  /* ----------------------------------------------------------------
     JetBrains live templates
  ---------------------------------------------------------------- */

  function emitJetBrains(input, lines, warner) {
    const stops = new Map();
    const expressions = [];
    const expressionNames = new Set();

    function ensureStop(index, defaultValue) {
      if (!stops.has(index)) {
        stops.set(index, defaultValue);
      } else if (!stops.get(index) && defaultValue) {
        stops.set(index, defaultValue);
      }
      return `P${index}`;
    }

    function ensureExpression(name) {
      if (!expressionNames.has(name)) {
        expressionNames.add(name);
        expressions.push({ name: `V_${name}`, expression: JETBRAINS_VARIABLES[name] });
      }
      return `V_${name}`;
    }

    function literal(text) {
      return text.replace(/\$/g, () => "$$");
    }

    function unsupportedVariable(variable) {
      warner.add(
        "unsupported-variable",
        `$${variable}`,
        `$${variable} is not available in JetBrains live templates; kept as literal text.`,
      );
    }

    function unsupportedPlaceholder(raw, code) {
      const message =
        code === "unsupported-choice"
          ? `${raw} is a choice placeholder, which JetBrains live templates do not support; kept as literal text.`
          : `${raw} cannot be represented as a JetBrains live template; kept as literal text.`;
      warner.add(code, raw, message);
      return literal(raw);
    }

    function convertLine(line) {
      let out = "";

      for (let i = 0; i < line.length; i += 1) {
        const ch = line[i];

        if (ch !== "$") {
          out += ch;
          continue;
        }

        if (!input.keepPlaceholders) {
          out += "$$";
          continue;
        }

        if (line[i + 1] === "{") {
          const end = findClosingBrace(line, i + 2);
          if (end !== -1) {
            const inner = line.slice(i + 2, end);
            const raw = line.slice(i, end + 1);
            const digits = /^(\d+)([\s\S]*)$/.exec(inner);

            if (digits) {
              const index = digits[1];
              const rest = digits[2];
              if (rest === "") {
                out += index === "0" ? "$END$" : `$${ensureStop(index, "")}$`;
              } else if (rest.startsWith(":")) {
                const defaultValue = rest.slice(1);
                if (index === "0" || /[$}{|\\]/.test(defaultValue)) {
                  out += unsupportedPlaceholder(raw, "unsupported-placeholder");
                } else {
                  out += `$${ensureStop(index, defaultValue)}$`;
                }
              } else if (rest.startsWith("|")) {
                out += unsupportedPlaceholder(raw, "unsupported-choice");
              } else {
                out += unsupportedPlaceholder(raw, "unsupported-placeholder");
              }
              i = end;
              continue;
            }

            const variable = variableNameFromInner(inner);
            if (variable) {
              if (inner === variable && Object.prototype.hasOwnProperty.call(JETBRAINS_VARIABLES, variable)) {
                out += `$${ensureExpression(variable)}$`;
              } else {
                unsupportedVariable(variable);
                out += literal(raw);
              }
              i = end;
              continue;
            }
          }
          out += "$$";
          continue;
        }

        const digits = /^\d+/.exec(line.slice(i + 1));
        if (digits) {
          if (digits[0] === "0") out += "$END$";
          else out += `$${ensureStop(digits[0], "")}$`;
          i += digits[0].length;
          continue;
        }

        const word = /^([A-Z][A-Z0-9_]*)/.exec(line.slice(i + 1));
        if (word && VS_CODE_VARIABLES.has(word[1])) {
          if (Object.prototype.hasOwnProperty.call(JETBRAINS_VARIABLES, word[1])) {
            out += `$${ensureExpression(word[1])}$`;
            i += word[1].length;
          } else {
            unsupportedVariable(word[1]);
            out += "$$";
          }
          continue;
        }

        out += "$$";
      }

      return out;
    }

    const valueText = lines.map(convertLine).join("\n");
    const context = JETBRAINS_CONTEXTS[input.scope] || "OTHER";
    const descriptionAttr = input.description ? ` description="${escapeXmlAttr(input.description)}"` : "";

    const variableLines = [];
    const stopIndexes = [...stops.keys()].sort((a, b) => Number(a) - Number(b));
    for (const index of stopIndexes) {
      variableLines.push(
        `    <variable name="${escapeXmlAttr(`P${index}`)}" expression="" defaultValue="${escapeXmlAttr(stops.get(index) || "")}" alwaysStopAt="true" />`,
      );
    }
    for (const item of expressions) {
      variableLines.push(
        `    <variable name="${escapeXmlAttr(item.name)}" expression="${escapeXmlAttr(item.expression)}" defaultValue="" alwaysStopAt="false" />`,
      );
    }

    const out = [
      '<templateSet group="Code to Snippet">',
      `  <template name="${escapeXmlAttr(input.prefix)}" value="${escapeXmlAttr(valueText)}"${descriptionAttr} toReformat="false" toShortenFQNames="false">`,
      ...variableLines,
      "    <context>",
      `      <option name="${context}" value="true" />`,
      "    </context>",
      "  </template>",
      "</templateSet>",
    ];
    return `${out.join("\n")}\n`;
  }

  /* ----------------------------------------------------------------
     Neovim LuaSnip
  ---------------------------------------------------------------- */

  function toLuaString(value) {
    const escaped = value.replace(/[\\"\u0000-\u001f]/g, (ch) => {
      if (ch === "\\") return "\\\\";
      if (ch === '"') return '\\"';
      if (ch === "\n") return "\\n";
      if (ch === "\r") return "\\r";
      if (ch === "\t") return "\\t";
      return `\\${String(ch.charCodeAt(0)).padStart(3, "0")}`;
    });
    return `"${escaped}"`;
  }

  function longBracketFor(content) {
    for (let level = 0; ; level += 1) {
      const equalSigns = "=".repeat(level);
      const close = `]${equalSigns}]`;
      if (!content.includes(close)) {
        return { open: `[${equalSigns}[`, close };
      }
    }
  }

  function emitLuaSnip(input, lines, warner) {
    const body = lines
      .map((line) =>
        toTextMateLine(line, input.keepPlaceholders, {
          variables: LUASNIP_VARIABLES,
          warnUnsupportedVariable: (token) =>
            warner.add(
              "unsupported-variable",
              token,
              `${token} is not available in Neovim LuaSnip; kept as literal text.`,
            ),
        }),
      )
      .join("\n");

    // A long bracket cannot preserve a newline that is its very first
    // character (Lua drops it), so fall back to a quoted string there.
    let bodyLiteral;
    if (body.startsWith("\n")) {
      bodyLiteral = toLuaString(body);
    } else {
      const bracket = longBracketFor(body);
      bodyLiteral = `${bracket.open}${body}${bracket.close}`;
    }
    const context = input.description
      ? `{ trig = ${toLuaString(input.prefix)}, desc = ${toLuaString(input.description)} }`
      : `{ trig = ${toLuaString(input.prefix)} }`;

    const out = [
      "-- Generated by Code to Snippet: Neovim + LuaSnip snippet.",
      "return {",
      '  require("luasnip").parser.parse_snippet(',
      `    ${context},`,
      `    ${bodyLiteral},`,
      "    { trim_empty = false, dedent = false }",
      "  ),",
      "}",
    ];
    return `${out.join("\n")}\n`;
  }

  /* ----------------------------------------------------------------
     Public API
  ---------------------------------------------------------------- */

  function splitLines(code) {
    return code.replace(/\r\n?/g, "\n").split("\n");
  }

  function slugify(value) {
    const slug = value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60)
      .replace(/-+$/g, "");
    return slug || "snippet";
  }

  function filenameFor(name, target = "vscode") {
    if (!TARGETS.includes(target)) {
      throw new Error(`Unknown target ${JSON.stringify(target)}.`);
    }
    return `${slugify(String(name || "snippet"))}${TARGET_INFO[target].extension}`;
  }

  function convert(input = {}) {
    const target = input.target === undefined ? "vscode" : input.target;
    if (!TARGETS.includes(target)) {
      throw new Error(`Unknown target ${JSON.stringify(target)}.`);
    }

    const code = input.code === undefined || input.code === null ? "" : String(input.code);
    const name = String(input.name === undefined || input.name === null ? "" : input.name).trim();
    const prefix = String(input.prefix === undefined || input.prefix === null ? "" : input.prefix).trim();
    const description = String(
      input.description === undefined || input.description === null ? "" : input.description,
    ).trim();
    const scope = String(input.scope === undefined || input.scope === null ? "" : input.scope);
    const keepPlaceholders = Boolean(input.keepPlaceholders);

    if (!code.trim()) throw new Error("Code is required.");
    if (!name) throw new Error("Snippet name is required.");
    if (!prefix) throw new Error("Snippet prefix is required.");

    const lines = splitLines(code);
    const normalized = { name, prefix, description, scope, keepPlaceholders };
    const warner = createWarner();
    let text;

    if (target === "vscode") {
      text = emitVsCode(normalized, lines);
    } else if (target === "sublime") {
      text = emitSublime(normalized, lines, warner);
    } else if (target === "jetbrains") {
      text = emitJetBrains(normalized, lines, warner);
    } else {
      text = emitLuaSnip(normalized, lines, warner);
    }

    return {
      text,
      filename: filenameFor(name, target),
      mime: TARGET_INFO[target].mime,
      warnings: warner.list,
    };
  }

  return {
    TARGETS: TARGETS.slice(),
    convert,
    filenameFor,
    slugify,
  };
});
