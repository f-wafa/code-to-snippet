"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

const SnippetConvert = require(path.join(__dirname, "..", "assets", "convert.js"));

const SAMPLE = {
  name: "Greeting function",
  prefix: "greet",
  description: "Log a friendly greeting",
  scope: "javascript",
  keepPlaceholders: true,
  code: [
    "function greet(name) {",
    '  const message = "Hello, " + name + "!";',
    "",
    "  console.log(message);",
    "}",
    "",
    'greet("World");',
  ].join("\n"),
};

function run(target, overrides = {}) {
  return SnippetConvert.convert({ ...SAMPLE, target, ...overrides });
}

function warningKey(warning) {
  return `${warning.code}:${warning.construct}`;
}

/* ------------------------------------------------------------------
   Shared API behaviour
------------------------------------------------------------------ */

test("exposes the four targets in order", () => {
  assert.deepEqual(SnippetConvert.TARGETS, ["vscode", "sublime", "jetbrains", "luasnip"]);
});

test("defaults to the vscode target", () => {
  const { target, ...input } = { ...SAMPLE, target: undefined };
  const implicit = SnippetConvert.convert(input);
  const explicit = run("vscode");
  assert.equal(implicit.text, explicit.text);
  assert.equal(implicit.filename, explicit.filename);
  assert.equal(implicit.mime, "application/json");
  void target;
});

test("filename, slug and mime follow the target", () => {
  assert.equal(run("vscode").filename, "greeting-function.code-snippets");
  assert.equal(run("sublime").filename, "greeting-function.sublime-snippet");
  assert.equal(run("jetbrains").filename, "greeting-function.xml");
  assert.equal(run("luasnip").filename, "greeting-function.lua");

  assert.equal(run("vscode").mime, "application/json");
  assert.equal(run("sublime").mime, "application/xml");
  assert.equal(run("jetbrains").mime, "application/xml");
  assert.equal(run("luasnip").mime, "text/x-lua");

  assert.equal(SnippetConvert.filenameFor("Héllo, Wörld!", "sublime"), "hello-world.sublime-snippet");
  assert.equal(SnippetConvert.filenameFor("___", "luasnip"), "snippet.lua");
  assert.equal(SnippetConvert.slugify("a".repeat(80)), "a".repeat(60));
  assert.equal(SnippetConvert.slugify("   "), "snippet");
});

test("every output ends with exactly one trailing newline", () => {
  for (const target of SnippetConvert.TARGETS) {
    const { text } = run(target);
    assert.ok(text.endsWith("\n"), `${target} should end with a newline`);
    assert.ok(!text.endsWith("\n\n"), `${target} should not end with a blank line`);
  }
});

test("line endings are normalised to LF in every target", () => {
  for (const target of SnippetConvert.TARGETS) {
    const lf = run(target, { code: "one\ntwo\nthree" }).text;
    const crlf = run(target, { code: "one\r\ntwo\rthree" }).text;
    assert.equal(crlf, lf, target);
    assert.ok(!crlf.includes("\r"), target);
  }
});

test("rejects unknown targets and incomplete input", () => {
  assert.throws(() => run("vim"), /Unknown target/);
  assert.throws(() => run("vscode", { code: "   \n\t" }), /Code is required/);
  assert.throws(() => run("vscode", { name: "  " }), /Snippet name is required/);
  assert.throws(() => run("vscode", { prefix: "" }), /Snippet prefix is required/);
});

test("keepPlaceholders on without placeholders matches keepPlaceholders off", () => {
  const code = "const x = 1;\nconsole.log(x);";
  for (const target of SnippetConvert.TARGETS) {
    assert.equal(
      run(target, { code, keepPlaceholders: true }).text,
      run(target, { code, keepPlaceholders: false }).text,
      target,
    );
  }
});

/* ------------------------------------------------------------------
   VS Code (golden: must stay byte-identical to the pre-existing app)
------------------------------------------------------------------ */

const VSCODE_SAMPLE_GOLDEN =
  '{\n  "Greeting function": {\n    "prefix": "greet",\n    "body": [\n' +
  '      "function greet(name) {",\n' +
  '      "  const message = \\"Hello, \\" + name + \\"!\\";",\n' +
  '      "",\n' +
  '      "  console.log(message);",\n' +
  '      "}",\n' +
  '      "",\n' +
  '      "greet(\\"World\\");"\n' +
  '    ],\n    "description": "Log a friendly greeting",\n    "scope": "javascript"\n  }\n}\n';

test("vscode: sample output is byte-identical to the previous app", () => {
  const result = run("vscode");
  assert.equal(result.text, VSCODE_SAMPLE_GOLDEN);
  assert.deepEqual(result.warnings, []);
});

test("vscode: literal dollar and backslashes are escaped like before", () => {
  const { text } = run("vscode", { code: "const el = $('.item');", description: "", scope: "" });
  assert.deepEqual(JSON.parse(text), {
    "Greeting function": { prefix: "greet", body: ["const el = \\$('.item');"] },
  });
  // `\d` and `\$` in plain code follow the original escaping rules.
  const backslashes = run("vscode", { code: "const re = /\\d+\\s\\$/; // \\$", description: "", scope: "" });
  assert.deepEqual(JSON.parse(backslashes.text)["Greeting function"].body, [
    "const re = /\\\\d+\\\\s\\\\\\$/; // \\\\\\$",
  ]);
});

test("vscode: keepPlaceholders passes through valid constructs and escapes the rest", () => {
  const on = run("vscode", {
    description: "",
    scope: "",
    keepPlaceholders: true,
    code: "$1 ${1} ${1:name} ${1|a,b|} $0 $TM_FILENAME ${TM_FILENAME/(.*)/x/} $CLIPBOARD $UNKNOWN ${name} $ $$",
  });
  assert.deepEqual(JSON.parse(on.text)["Greeting function"].body, [
    "$1 ${1} ${1:name} ${1|a,b|} $0 $TM_FILENAME ${TM_FILENAME/(.*)/x/} $CLIPBOARD \\$UNKNOWN \\${name} \\$ \\$\\$",
  ]);

  const off = run("vscode", {
    description: "",
    scope: "",
    keepPlaceholders: false,
    code: "$1 ${1:name} $TM_FILENAME",
  });
  assert.deepEqual(JSON.parse(off.text)["Greeting function"].body, ["\\$1 \\${1:name} \\$TM_FILENAME"]);
});

test("vscode: CRLF input is split into LF lines", () => {
  const { text } = run("vscode", { code: "a\r\nb\rc", description: "", scope: "" });
  assert.deepEqual(JSON.parse(text)["Greeting function"].body, ["a", "b", "c"]);
});

test("vscode: a snippet named __proto__ is written as a normal key", () => {
  const { text } = run("vscode", { name: "__proto__", description: "", scope: "", code: "x" });
  assert.deepEqual(JSON.parse(text), { ["__proto__"]: { prefix: "greet", body: ["x"] } });
});

/* ------------------------------------------------------------------
   Sublime Text
------------------------------------------------------------------ */

test("sublime: golden output for a single literal dollar", () => {
  const { text, warnings } = run("sublime", {
    code: "const el = $('.item');\nconsole.log(el);",
    description: "Pick an element",
    scope: "javascript",
    prefix: "sel",
    name: "Select item",
  });
  assert.equal(
    text,
    "<snippet>\n" +
      "  <content><![CDATA[const el = \\$('.item');\nconsole.log(el);]]></content>\n" +
      "  <tabTrigger>sel</tabTrigger>\n" +
      "  <scope>source.js</scope>\n" +
      "  <description>Pick an element</description>\n" +
      "</snippet>\n",
  );
  assert.deepEqual(warnings, []);
});

test("sublime: CDATA terminator inside code is split safely", () => {
  const { text } = run("sublime", { code: "a]]>b", description: "", scope: "" });
  assert.ok(text.includes("<content><![CDATA[a]]$NOT_DEFINED>b]]></content>"));
  assert.ok(!text.includes("a]]>b"));
});

test("sublime: trigger and description are XML-escaped, content stays CDATA", () => {
  const { text } = run("sublime", {
    code: "x < 1 && y > 2",
    prefix: "a&b<c>",
    description: 'Say "hi" & <go>',
    scope: "",
  });
  assert.ok(text.includes("  <tabTrigger>a&amp;b&lt;c&gt;</tabTrigger>\n"));
  assert.ok(text.includes('  <description>Say "hi" &amp; &lt;go&gt;</description>\n'));
  // `<` and `>` inside the code remain raw inside the CDATA section.
  assert.ok(text.includes("<content><![CDATA[x < 1 && y > 2]]></content>"));
  // No scope for "All languages".
  assert.ok(!text.includes("<scope>"));
});

test("sublime: scope mapping covers the language list and flags unmapped ones", () => {
  const mapping = {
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
  for (const [id, scope] of Object.entries(mapping)) {
    const result = run("sublime", { scope: id });
    assert.ok(result.text.includes(`  <scope>${scope}</scope>\n`), `${id} -> ${scope}`);
    assert.deepEqual(result.warnings, [], id);
  }

  for (const id of ["vue", "svelte"]) {
    const result = run("sublime", { scope: id });
    assert.ok(!result.text.includes("<scope>"), id);
    assert.deepEqual(result.warnings.map(warningKey), [`unmapped-scope:${id}`]);
  }
});

test("sublime: description is omitted when empty", () => {
  const { text } = run("sublime", { description: "" });
  assert.ok(!text.includes("<description>"));
  assert.ok(text.includes("<tabTrigger>greet</tabTrigger>"));
});

test("sublime: only supported variables pass through; others become literal with a warning", () => {
  const { text, warnings } = run("sublime", {
    description: "",
    code: "$TM_FILENAME ${TM_FILEPATH} ${TM_FILENAME/(.*)/x/} $CLIPBOARD ${CLIPBOARD} $CLIPBOARD $CURRENT_YEAR $1 ${1:name} ${1|a,b|}",
  });
  const content = text.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)[1];
  assert.equal(
    content,
    "$TM_FILENAME ${TM_FILEPATH} ${TM_FILENAME/(.*)/x/} \\$CLIPBOARD \\${CLIPBOARD} \\$CLIPBOARD \\$CURRENT_YEAR $1 ${1:name} ${1|a,b|}",
  );
  assert.deepEqual(warnings.map(warningKey), ["unsupported-variable:$CLIPBOARD", "unsupported-variable:$CURRENT_YEAR"]);
  for (const warning of warnings) assert.match(warning.message, /Sublime Text/);
});

test("sublime: keepPlaceholders off escapes every dollar and emits no variable warnings", () => {
  const { text, warnings } = run("sublime", {
    keepPlaceholders: false,
    code: "$1 ${1:name} $TM_FILENAME $CLIPBOARD ** $",
  });
  const content = text.match(/<!\[CDATA\[([\s\S]*?)\]\]>/)[1];
  assert.equal(content, "\\$1 \\${1:name} \\$TM_FILENAME \\$CLIPBOARD ** \\$");
  assert.deepEqual(warnings, []);
});

test("sublime: backslashes are doubled in content", () => {
  const { text } = run("sublime", { description: "", scope: "", code: "\\d \\$ \\\\" });
  assert.ok(text.includes("<content><![CDATA[\\\\d \\\\\\$ \\\\\\\\]]></content>"));
});

/* ------------------------------------------------------------------
   JetBrains live templates
------------------------------------------------------------------ */

test("jetbrains: golden output without placeholders", () => {
  const { text, warnings } = run("jetbrains", {
    code: "const el = $('.item');\nconsole.log(el);",
    description: "Pick an element",
    scope: "javascript",
    prefix: "sel",
    name: "Select item",
  });
  assert.equal(
    text,
    '<templateSet group="Code to Snippet">\n' +
      '  <template name="sel" value="const el = $$(\'.item\');&#10;console.log(el);" description="Pick an element" toReformat="false" toShortenFQNames="false">\n' +
      "    <context>\n" +
      '      <option name="JAVA_SCRIPT" value="true" />\n' +
      "    </context>\n" +
      "  </template>\n" +
      "</templateSet>\n",
  );
  assert.deepEqual(warnings, []);
});

test("jetbrains: tab stops get P variables in numeric order with defaults", () => {
  const { text, warnings } = run("jetbrains", {
    description: "",
    prefix: "log",
    scope: "",
    code: "console.log(${2:msg}, ${2}, $1, $0, ${3:});",
  });
  assert.equal(
    text,
    '<templateSet group="Code to Snippet">\n' +
      '  <template name="log" value="console.log($P2$, $P2$, $P1$, $END$, $P3$);" toReformat="false" toShortenFQNames="false">\n' +
      '    <variable name="P1" expression="" defaultValue="" alwaysStopAt="true" />\n' +
      '    <variable name="P2" expression="" defaultValue="msg" alwaysStopAt="true" />\n' +
      '    <variable name="P3" expression="" defaultValue="" alwaysStopAt="true" />\n' +
      "    <context>\n" +
      '      <option name="OTHER" value="true" />\n' +
      "    </context>\n" +
      "  </template>\n" +
      "</templateSet>\n",
  );
  assert.deepEqual(warnings, []);
});

test("jetbrains: a repeated stop keeps the default from its first defaulted use", () => {
  const { text } = run("jetbrains", { description: "", scope: "", code: "$1 ${1:first} ${1:second}" });
  assert.ok(text.includes('value="$P1$ $P1$ $P1$"'));
  assert.ok(text.includes('    <variable name="P1" expression="" defaultValue="first" alwaysStopAt="true" />\n'));
  assert.equal(text.match(/<variable /g).length, 1);
});

test("jetbrains: choices and complex defaults are kept as literal text with warnings", () => {
  const { text, warnings } = run("jetbrains", {
    description: "",
    scope: "",
    code: "${1|a,b|} ${2:a$b} ${3:a{b}} ${4:a|b} ${0:end} ${5:a\\b}",
  });
  assert.ok(
    text.includes(
      'value="$${1|a,b|} $${2:a$$b} $${3:a{b}} $${4:a|b} $${0:end} $${5:a\\b}"',
    ),
  );
  assert.equal(text.match(/<variable /g), null);
  assert.deepEqual(warnings.map(warningKey), [
    "unsupported-choice:${1|a,b|}",
    "unsupported-placeholder:${2:a$b}",
    "unsupported-placeholder:${3:a{b}}",
    "unsupported-placeholder:${4:a|b}",
    "unsupported-placeholder:${0:end}",
    "unsupported-placeholder:${5:a\\b}",
  ]);
});

test("jetbrains: supported variables become expression variables", () => {
  const { text, warnings } = run("jetbrains", {
    description: "",
    scope: "",
    code: "$TM_FILENAME ${TM_FILEPATH} $TM_LINE_NUMBER $CLIPBOARD $CURRENT_YEAR $CURRENT_MONTH $CURRENT_DATE $CURRENT_HOUR $CURRENT_MINUTE $CURRENT_SECOND $TM_FILENAME",
  });
  assert.ok(
    text.includes(
      'value="$V_TM_FILENAME$ $V_TM_FILEPATH$ $V_TM_LINE_NUMBER$ $V_CLIPBOARD$ $V_CURRENT_YEAR$ $V_CURRENT_MONTH$ $V_CURRENT_DATE$ $V_CURRENT_HOUR$ $V_CURRENT_MINUTE$ $V_CURRENT_SECOND$ $V_TM_FILENAME$"',
    ),
  );
  assert.deepEqual(
    text
      .split("\n")
      .filter((line) => line.includes("alwaysStopAt=\"false\"")),
    [
      '    <variable name="V_TM_FILENAME" expression="fileName()" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_TM_FILEPATH" expression="filePath()" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_TM_LINE_NUMBER" expression="lineNumber()" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CLIPBOARD" expression="clipboard()" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CURRENT_YEAR" expression="date(&quot;yyyy&quot;)" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CURRENT_MONTH" expression="date(&quot;MM&quot;)" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CURRENT_DATE" expression="date(&quot;dd&quot;)" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CURRENT_HOUR" expression="date(&quot;HH&quot;)" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CURRENT_MINUTE" expression="date(&quot;mm&quot;)" defaultValue="" alwaysStopAt="false" />',
      '    <variable name="V_CURRENT_SECOND" expression="date(&quot;ss&quot;)" defaultValue="" alwaysStopAt="false" />',
    ],
  );
  assert.deepEqual(warnings, []);
});

test("jetbrains: unsupported variables and modified variables stay literal with warnings", () => {
  const { text, warnings } = run("jetbrains", {
    description: "",
    scope: "",
    code: "$WORKSPACE_NAME $RANDOM $UUID $TM_FILENAME ${TM_FILENAME:def} ${TM_FILENAME/(.*)/x/} ${CLIPBOARD} $UNKNOWN",
  });
  assert.ok(
    text.includes(
      'value="$$WORKSPACE_NAME $$RANDOM $$UUID $V_TM_FILENAME$ $${TM_FILENAME:def} $${TM_FILENAME/(.*)/x/} $V_CLIPBOARD$ $$UNKNOWN"',
    ),
  );
  assert.deepEqual(warnings.map(warningKey), [
    "unsupported-variable:$WORKSPACE_NAME",
    "unsupported-variable:$RANDOM",
    "unsupported-variable:$UUID",
    "unsupported-variable:$TM_FILENAME",
  ]);
  // Only the two mapped variables are declared; no P variables for literals.
  assert.deepEqual(
    text.match(/<variable name="[^"]+"/g),
    ['<variable name="V_TM_FILENAME"', '<variable name="V_CLIPBOARD"'],
  );
});

test("jetbrains: keepPlaceholders off doubles every dollar and declares nothing", () => {
  const { text, warnings } = run("jetbrains", {
    keepPlaceholders: false,
    description: "",
    scope: "",
    code: "$1 ${1:name} $TM_FILENAME $$",
  });
  assert.ok(text.includes('value="$$1 $${1:name} $$TM_FILENAME $$$$"'));
  assert.equal(text.match(/<variable /g), null);
  assert.deepEqual(warnings, []);
});

test("jetbrains: attributes escape XML specials, newlines and tabs", () => {
  const { text } = run("jetbrains", {
    code: '<tag a="b" c=\'d\'>&\t</template>',
    name: "Attr",
    prefix: 'p<&>"',
    description: 'Say "hi" <now> & then',
    scope: "",
  });
  assert.ok(
    text.includes(
      '  <template name="p&lt;&amp;&gt;&quot;" value="&lt;tag a=&quot;b&quot; c=\'d\'&gt;&amp;&#9;&lt;/template&gt;" description="Say &quot;hi&quot; &lt;now&gt; &amp; then" toReformat="false" toShortenFQNames="false">\n',
    ),
  );
  // The attribute has no raw newlines; real newlines come from code lines only.
  const openingTag = text.split("\n")[1];
  assert.equal(openingTag.trim().startsWith("<template "), true);
  assert.ok(!openingTag.includes("\t"));
});

test("jetbrains: context mapping follows the language and falls back to OTHER", () => {
  const expected = {
    javascript: "JAVA_SCRIPT",
    javascriptreact: "JAVA_SCRIPT",
    typescript: "TYPESCRIPT",
    typescriptreact: "TYPESCRIPT",
    html: "HTML",
    css: "CSS",
    scss: "CSS",
    sql: "SQL",
    java: "JAVA_CODE",
    python: "OTHER",
    rust: "OTHER",
    vue: "OTHER",
    svelte: "OTHER",
    plaintext: "OTHER",
    "": "OTHER",
  };
  for (const [scope, context] of Object.entries(expected)) {
    const { text } = run("jetbrains", { scope });
    assert.ok(text.includes(`      <option name="${context}" value="true" />\n`), `${scope} -> ${context}`);
  }
});

test("jetbrains: defaultValue is XML attribute escaped", () => {
  const { text } = run("jetbrains", { description: "", scope: "", code: "${1:a < b & \"c\" > d}" });
  assert.ok(text.includes('    <variable name="P1" expression="" defaultValue="a &lt; b &amp; &quot;c&quot; &gt; d" alwaysStopAt="true" />\n'));
});

/* ------------------------------------------------------------------
   Neovim LuaSnip
------------------------------------------------------------------ */

test("luasnip: golden output for a single literal dollar", () => {
  const { text, warnings } = run("luasnip", {
    code: "const el = $('.item');\nconsole.log(el);",
    description: "Pick an element",
    scope: "javascript",
    prefix: "sel",
    name: "Select item",
  });
  assert.equal(
    text,
    "-- Generated by Code to Snippet: Neovim + LuaSnip snippet.\n" +
      "return {\n" +
      '  require("luasnip").parser.parse_snippet(\n' +
      '    { trig = "sel", desc = "Pick an element" },\n' +
      "    [[const el = \\$('.item');\nconsole.log(el);]],\n" +
      "    { trim_empty = false, dedent = false }\n" +
      "  ),\n" +
      "}\n",
  );
  assert.deepEqual(warnings, []);
});

test("luasnip: trigger and description are escaped Lua strings and desc is optional", () => {
  const withDesc = run("luasnip", {
    prefix: 'a"b\\c',
    description: "line1\nline2\t\"quoted\"",
    code: "x",
  });
  assert.ok(withDesc.text.includes('    { trig = "a\\"b\\\\c", desc = "line1\\nline2\\t\\"quoted\\"" },\n'));

  const withoutDesc = run("luasnip", { description: "", code: "x" });
  assert.ok(withoutDesc.text.includes('    { trig = "greet" },\n'));
  assert.ok(!withoutDesc.text.includes("desc ="));
});

test("luasnip: long bracket level grows until the body cannot close it", () => {
  const plain = run("luasnip", { description: "", code: "a [b] c" });
  assert.ok(plain.text.includes("    [[a [b] c]],\n"));

  const levelOne = run("luasnip", { description: "", code: "a ]] c" });
  assert.ok(levelOne.text.includes("    [=[a ]] c]=],\n"));

  const levelTwo = run("luasnip", { description: "", code: "a ]] ]=] c" });
  assert.ok(levelTwo.text.includes("    [==[a ]] ]=] c]==],\n"));
});

test("luasnip: a body starting with a newline uses a quoted string instead", () => {
  const { text } = run("luasnip", { description: "", code: "\nfirst line\n$1" });
  assert.ok(text.includes('    "\\nfirst line\\n$1",\n'));
});

test("luasnip: indentation, tabs and blank lines inside the body are untouched", () => {
  const code = "function a() {\n\tif (x) {\n\n    return 1;\n  }\n}";
  const { text } = run("luasnip", { description: "", code });
  assert.ok(text.includes(`    [[${code}]],\n`));
});

test("luasnip: supported TM_* variables pass through; others are literal with warnings", () => {
  const { text, warnings } = run("luasnip", {
    description: "",
    code: "$TM_SELECTED_TEXT $TM_CURRENT_LINE $TM_CURRENT_WORD $TM_LINE_INDEX $TM_LINE_NUMBER $TM_FILENAME $TM_FILENAME_BASE $TM_DIRECTORY $TM_FILEPATH $TM_FILENAME/(.*)/x/ ${TM_FILENAME/(.*)/x/} $CLIPBOARD $CURRENT_YEAR ${CLIPBOARD}",
  });
  const expected =
    "$TM_SELECTED_TEXT $TM_CURRENT_LINE $TM_CURRENT_WORD $TM_LINE_INDEX $TM_LINE_NUMBER $TM_FILENAME $TM_FILENAME_BASE $TM_DIRECTORY $TM_FILEPATH $TM_FILENAME/(.*)/x/ ${TM_FILENAME/(.*)/x/} \\$CLIPBOARD \\$CURRENT_YEAR \\${CLIPBOARD}";
  assert.ok(text.includes(`    [[${expected}]],\n`));
  assert.deepEqual(warnings.map(warningKey), [
    "unsupported-variable:$CLIPBOARD",
    "unsupported-variable:$CURRENT_YEAR",
  ]);
  for (const warning of warnings) assert.match(warning.message, /LuaSnip/);
});

test("luasnip: placeholders pass through when kept and are escaped when disabled", () => {
  const on = run("luasnip", { description: "", code: "$1 ${1:name} ${1|a,b|} $0 $TM_FILENAME" });
  assert.ok(on.text.includes("    [[$1 ${1:name} ${1|a,b|} $0 $TM_FILENAME]],\n"));

  const off = run("luasnip", {
    keepPlaceholders: false,
    description: "",
    code: "$1 ${1:name} ${1|a,b|} $0 $TM_FILENAME",
  });
  assert.ok(off.text.includes("    [[\\$1 \\${1:name} \\${1|a,b|} \\$0 \\$TM_FILENAME]],\n"));
  assert.deepEqual(off.warnings, []);
});

test("luasnip: backslashes are doubled when escaped", () => {
  const { text } = run("luasnip", { description: "", code: "\\d \\$" });
  assert.ok(text.includes("    [[\\\\d \\\\\\$]],\n"));
});
