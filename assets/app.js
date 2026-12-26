/* ------------------------------------------------------------------
   Code to Snippet
   UI for converting plain code into editor snippets. All conversion
   rules live in assets/convert.js, loaded just before this file.
------------------------------------------------------------------ */

(() => {
  "use strict";

  const Converter = globalThis.SnippetConvert;

  const TARGET_INFO = {
    vscode: {
      badge: "VS Code JSON",
      outputLabel: "Generated VS Code snippet JSON",
      mime: "application/json",
    },
    sublime: {
      badge: "Sublime snippet",
      outputLabel: "Generated Sublime Text snippet XML",
      mime: "application/xml",
    },
    jetbrains: {
      badge: "JetBrains XML",
      outputLabel: "Generated JetBrains live template XML",
      mime: "application/xml",
    },
    luasnip: {
      badge: "Neovim Lua",
      outputLabel: "Generated Neovim LuaSnip snippet",
      mime: "text/x-lua",
    },
  };

  const SAMPLE = {
    name: "Greeting function",
    prefix: "greet",
    description: "Log a friendly greeting",
    scope: "javascript",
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

  const els = {
    code: document.getElementById("code-input"),
    name: document.getElementById("snippet-name"),
    prefix: document.getElementById("snippet-prefix"),
    description: document.getElementById("snippet-description"),
    scope: document.getElementById("snippet-scope"),
    target: document.getElementById("snippet-target"),
    targetBadge: document.getElementById("target-badge"),
    keep: document.getElementById("keep-placeholders"),
    inputGutter: document.querySelector("#input-gutter .gutter-inner"),
    inputGutterBox: document.getElementById("input-gutter"),
    outputGutter: document.querySelector("#output-gutter .gutter-inner"),
    outputGutterBox: document.getElementById("output-gutter"),
    outputViewport: document.getElementById("output-viewport"),
    outputCode: document.getElementById("output-code"),
    outputEmpty: document.getElementById("output-empty"),
    emptyTitle: document.getElementById("empty-title"),
    emptyCopy: document.getElementById("empty-copy"),
    outputWarnings: document.getElementById("output-warnings"),
    outputStatus: document.getElementById("output-status"),
    outputFilename: document.getElementById("output-title"),
    statusDot: document.getElementById("status-dot"),
    inputStats: document.getElementById("input-stats"),
    copy: document.getElementById("copy-output"),
    download: document.getElementById("download-output"),
    loadExample: document.getElementById("load-example"),
    clear: document.getElementById("clear-code"),
    copyLabel: document.querySelector("#copy-output span"),
  };

  let outputText = "";
  let fileName = "snippet.code-snippets";
  let outputMime = "application/json";
  let isReady = false;
  let copyTimer = null;

  function splitLines(code) {
    return code.replace(/\r\n?/g, "\n").split("\n");
  }

  function plural(count, singular) {
    return `${count.toLocaleString("en-US")} ${singular}${count === 1 ? "" : "s"}`;
  }

  /* ----------------------------------------------------------------
     Display helpers
  ---------------------------------------------------------------- */

  function escapeHtml(value) {
    return value.replace(/[&<>]/g, (ch) => {
      if (ch === "&") return "&amp;";
      if (ch === "<") return "&lt;";
      return "&gt;";
    });
  }

  function highlightJson(text) {
    if (!text) return "";

    const token = /("(?:\\.|[^"\\])*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b|([{}\[\],])/g;
    let html = "";
    let lastIndex = 0;
    let match;

    while ((match = token.exec(text)) !== null) {
      html += escapeHtml(text.slice(lastIndex, match.index));

      if (match[1] !== undefined) {
        if (match[2] !== undefined) {
          html += `<span class="tok-key">${escapeHtml(match[1])}</span>`;
          html += `<span class="tok-punct">${escapeHtml(match[2])}</span>`;
        } else {
          html += `<span class="tok-string">${escapeHtml(match[1])}</span>`;
        }
      } else if (match[3] !== undefined) {
        html += `<span class="tok-number">${escapeHtml(match[3])}</span>`;
      } else if (match[4] !== undefined) {
        html += `<span class="tok-literal">${escapeHtml(match[4])}</span>`;
      } else if (match[5] !== undefined) {
        html += `<span class="tok-punct">${escapeHtml(match[5])}</span>`;
      }

      lastIndex = token.lastIndex;
    }

    return html + escapeHtml(text.slice(lastIndex));
  }

  function renderGutter(container, lineCount) {
    if (lineCount <= 0) {
      container.replaceChildren();
      return;
    }

    const fragment = document.createDocumentFragment();
    for (let i = 1; i <= lineCount; i += 1) {
      const line = document.createElement("span");
      line.textContent = String(i);
      fragment.appendChild(line);
    }
    container.replaceChildren(fragment);
  }

  function setStatus(message, tone) {
    const className = "status" + (tone ? ` is-${tone}` : "");
    if (els.outputStatus.textContent !== message) {
      els.outputStatus.textContent = message;
    }
    if (els.outputStatus.className !== className) {
      els.outputStatus.className = className;
    }
    const dotTone = tone === "ready" ? "ready" : tone === "error" ? "error" : "muted";
    if (els.statusDot.dataset.tone !== dotTone) {
      els.statusDot.dataset.tone = dotTone;
    }
    els.statusDot.classList.toggle("is-valid", tone === "ready");
  }

  function setEmptyState(title, copy) {
    els.emptyTitle.textContent = title;
    els.emptyCopy.textContent = copy;
  }

  function renderWarnings(warnings) {
    const box = els.outputWarnings;
    if (!box) return;

    if (!warnings || warnings.length === 0) {
      box.hidden = true;
      box.replaceChildren();
      return;
    }

    const title = document.createElement("strong");
    title.className = "output-warnings-title";
    title.textContent = plural(warnings.length, "format note");

    const list = document.createElement("ul");
    list.className = "output-warnings-list";
    for (const warning of warnings) {
      const item = document.createElement("li");
      item.textContent = warning.message;
      list.appendChild(item);
    }

    box.replaceChildren(title, list);
    box.hidden = false;
  }

  /* ----------------------------------------------------------------
     Main render
  ---------------------------------------------------------------- */

  function update() {
    resetCopyButton();

    const code = els.code.value;
    const name = els.name.value.trim();
    const prefix = els.prefix.value.trim();
    const description = els.description.value.trim();
    const scope = els.scope.value;
    const keepPlaceholders = els.keep.checked;
    const target = TARGET_INFO[els.target.value] ? els.target.value : "vscode";
    const targetInfo = TARGET_INFO[target];

    const codeLines = splitLines(code);
    const inputLineCount = code === "" ? 1 : codeLines.length;
    els.inputStats.textContent = `${plural(inputLineCount, "line")} · ${plural(code.length, "character")}`;
    renderGutter(els.inputGutter, inputLineCount);

    const hasCode = code.trim().length > 0;
    isReady = Boolean(hasCode && name && prefix);

    els.targetBadge.textContent = targetInfo.badge;
    els.outputCode.setAttribute("aria-label", targetInfo.outputLabel);

    if (isReady) {
      const result = Converter.convert({
        code,
        name,
        prefix,
        description,
        scope,
        keepPlaceholders,
        target,
      });
      outputText = result.text;
      fileName = result.filename;
      outputMime = result.mime;
      renderWarnings(result.warnings);
    } else {
      outputText = "";
      fileName = Converter.filenameFor(name || "snippet", target);
      outputMime = targetInfo.mime;
      renderWarnings([]);
    }

    els.outputFilename.textContent = fileName;
    els.outputFilename.title = fileName;
    els.download.setAttribute("aria-label", `Download ${fileName}`);

    if (outputText) {
      if (target === "vscode") {
        els.outputCode.innerHTML = highlightJson(outputText);
      } else {
        // Non-JSON formats can echo markup from the user's code; keep it as text.
        els.outputCode.textContent = outputText;
      }
      renderGutter(els.outputGutter, splitLines(outputText.slice(0, -1)).length);
    } else {
      els.outputCode.textContent = "";
      renderGutter(els.outputGutter, 0);
    }

    els.outputEmpty.hidden = isReady;
    els.copy.disabled = !isReady;
    els.download.disabled = !isReady;

    if (isReady) {
      setStatus("Ready to copy or download.", "ready");
    } else if (!hasCode) {
      setEmptyState("Nothing to convert yet", "Paste some code to see the snippet.");
      setStatus("Paste some code to get started.", "muted");
    } else if (!name && !prefix) {
      setEmptyState("Almost there", "Add a snippet name and prefix to finish.");
      setStatus("Add a snippet name and prefix.", "error");
    } else if (!name) {
      setEmptyState("Almost there", "Add a snippet name to finish.");
      setStatus("Add a snippet name.", "error");
    } else {
      setEmptyState("Almost there", "Add a prefix to trigger the snippet.");
      setStatus("Add a prefix to trigger the snippet.", "error");
    }

    els.inputGutterBox.scrollTop = els.code.scrollTop;
    els.outputGutterBox.scrollTop = els.outputViewport.scrollTop;
  }

  /* ----------------------------------------------------------------
     Actions
  ---------------------------------------------------------------- */

  function resetCopyButton() {
    if (!els.copy.classList.contains("is-copied")) return;
    clearTimeout(copyTimer);
    els.copy.classList.remove("is-copied");
    els.copyLabel.textContent = "Copy";
  }

  function fallbackCopy(text) {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.top = "-1000px";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();

    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }

    helper.remove();
    return copied;
  }

  async function copyOutput() {
    if (!isReady || !outputText) return;

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(outputText);
        copied = true;
      } catch {
        copied = fallbackCopy(outputText);
      }
    } else {
      copied = fallbackCopy(outputText);
    }

    if (!copied) {
      setStatus("Copy failed. Select the output and copy it manually.", "error");
      return;
    }

    clearTimeout(copyTimer);
    els.copy.classList.add("is-copied");
    els.copyLabel.textContent = "Copied";
    setStatus("Copied to clipboard.", "ready");
    copyTimer = setTimeout(() => {
      resetCopyButton();
      if (isReady) setStatus("Ready to copy or download.", "ready");
    }, 1800);
  }

  function downloadFile() {
    if (!isReady || !outputText) return;

    const blob = new Blob([outputText], { type: `${outputMime};charset=utf-8` });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function loadExample() {
    els.code.value = SAMPLE.code;
    els.name.value = SAMPLE.name;
    els.prefix.value = SAMPLE.prefix;
    els.description.value = SAMPLE.description;
    els.scope.value = SAMPLE.scope;
    els.target.value = "vscode";
    els.keep.checked = true;
    els.code.scrollTop = 0;
    els.outputViewport.scrollTop = 0;
    update();
    els.code.focus();
    els.code.setSelectionRange(SAMPLE.code.length, SAMPLE.code.length);
  }

  function clearCode() {
    els.code.value = "";
    els.code.scrollTop = 0;
    update();
    els.code.focus();
  }

  const SCROLL_MIN_MS = 200;
  const SCROLL_MAX_MS = 520;
  const SCROLL_BASE_MS = 120;
  const SCROLL_MS_PER_PX = 0.18;
  const SCROLL_KEYS = new Set([
    "ArrowUp",
    "ArrowDown",
    "PageUp",
    "PageDown",
    "Home",
    "End",
    " ",
    "Escape",
    "Tab",
  ]);

  let scrollToken = 0;

  function scrollDuration(distance) {
    // Native smooth scroll still takes about 250ms for a short hop.
    return Math.min(
      SCROLL_MAX_MS,
      Math.max(SCROLL_MIN_MS, SCROLL_BASE_MS + distance * SCROLL_MS_PER_PX),
    );
  }

  function cancelScroll() {
    scrollToken += 1;
  }

  function scrollToHash(hash) {
    let id;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return false;
    }

    const target = id ? document.getElementById(id) : document.documentElement;
    if (!target) return false;

    const token = ++scrollToken;
    const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const start = window.scrollY;
    const rawTop = target.getBoundingClientRect().top + start - offset;
    const targetTop = Math.min(maxScroll, Math.max(0, rawTop));
    const distance = Math.abs(targetTop - start);

    const url = `${window.location.pathname}${window.location.search}${hash}`;
    if (window.location.hash === hash) {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
    }

    if (distance < 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, targetTop);
      return true;
    }

    const duration = scrollDuration(distance);
    const started = performance.now();

    function step(now) {
      if (token !== scrollToken) return;

      const progress = Math.min(1, (now - started) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, start + (targetTop - start) * eased);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetTop);
      }
    }

    window.requestAnimationFrame(step);
    return true;
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest('a[href^="#"]');
    if (!link || link.classList.contains("skip-link")) return;
    if (link.target && link.target !== "_self") return;
    if (!scrollToHash(link.getAttribute("href"))) return;

    event.preventDefault();
  });

  window.addEventListener("wheel", cancelScroll, { passive: true });
  window.addEventListener("touchstart", cancelScroll, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (SCROLL_KEYS.has(event.key)) cancelScroll();
  });

  /* ----------------------------------------------------------------
     Events and start
  ---------------------------------------------------------------- */

  els.code.addEventListener("input", update);
  els.name.addEventListener("input", update);
  els.prefix.addEventListener("input", update);
  els.description.addEventListener("input", update);
  els.scope.addEventListener("change", update);
  els.target.addEventListener("change", update);
  els.keep.addEventListener("change", update);

  els.code.addEventListener("scroll", () => {
    els.inputGutterBox.scrollTop = els.code.scrollTop;
  });

  els.outputViewport.addEventListener("scroll", () => {
    els.outputGutterBox.scrollTop = els.outputViewport.scrollTop;
  });

  els.code.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || event.shiftKey) return;
    event.preventDefault();
    els.code.setRangeText("  ", els.code.selectionStart, els.code.selectionEnd, "end");
    update();
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      copyOutput();
    }
  });

  els.loadExample.addEventListener("click", loadExample);
  els.clear.addEventListener("click", clearCode);
  els.copy.addEventListener("click", copyOutput);
  els.download.addEventListener("click", downloadFile);

  /* ----------------------------------------------------------------
     Theme switch (dark default, light persisted on the device)
  ---------------------------------------------------------------- */

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const themeColor = document.getElementById("theme-color");
  const THEME_COLORS = { dark: "#141517", light: "#e2e1de" };

  function applyTheme(theme, persist) {
    const dark = theme !== "light";
    root.classList.toggle("dark", dark);
    if (themeToggle) themeToggle.setAttribute("aria-checked", String(dark));
    if (themeLabel) themeLabel.textContent = dark ? "Dark" : "Light";
    if (themeColor) {
      themeColor.setAttribute("content", dark ? THEME_COLORS.dark : THEME_COLORS.light);
    }
    if (persist) {
      try {
        localStorage.setItem("cts-theme", dark ? "dark" : "light");
      } catch {
        /* Storage can be unavailable in private windows; the theme still switches. */
      }
    }
  }

  applyTheme(root.classList.contains("dark") ? "dark" : "light", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(root.classList.contains("dark") ? "light" : "dark", true);
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === "cts-theme") {
      applyTheme(event.newValue === "light" ? "light" : "dark", false);
    }
  });

  /* ----------------------------------------------------------------
     Reference tabs (click, arrow keys, Home and End)
  ---------------------------------------------------------------- */

  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab, moveFocus) {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute("aria-controls"));
      if (panel) panel.hidden = !selected;
    });
    if (moveFocus) tab.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab, false));
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight") next = tabs[(index + 1) % tabs.length];
      else if (event.key === "ArrowLeft") next = tabs[(index - 1 + tabs.length) % tabs.length];
      else if (event.key === "Home") next = tabs[0];
      else if (event.key === "End") next = tabs[tabs.length - 1];
      if (!next) return;
      event.preventDefault();
      selectTab(next, true);
    });
  });

  els.code.value = SAMPLE.code;
  update();
})();

