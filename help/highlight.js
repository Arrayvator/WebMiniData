// help/highlight.js — подсветка кода WebMiniData для страниц справки.

(function () {
  "use strict";

  const KEYWORDS = new Set([
    "if", "else", "then", "while", "for", "to", "step", "break",
    "do", "print", "println", "and", "or", "not",
    "by", "agg", "having", "order", "on", "how", "suffixes", "names",
    "when", "before", "after", "inside", "ignore", "rows", "cols",
    "coef", "only", "approx", "percent", "skip",
    "vertical", "horizontal", "left", "inner", "right", "outer",
    "iqr", "zscore", "percentile",
    "bins", "title", "xlabel", "ylabel", "color", "save", "static",
    // === FORM ===
    "form",
  ]);

  const ATOMS = new Set([
    "true", "false", "none", "az", "za", "all", "last", "end",
  ]);

  // Список функций, которые нужно подсвечивать зелёным
  const FUNCTIONS = new Set([
    "vlookup", "sum", "avg", "min", "max", "count", "median", "std",
    "filterif", "sort", "lenrow", "lencol", "addcolumn", "printshow",
    "groupby", "pivot", "join", "chart", "report", "date", "datediff",
    "filterdate", "datefilter", "фильтрдат",
    // === FORM ===
    "edit", "memo", "button", "close",
  ]);

  const RE = /("(?:\\.|[^"\\])*")|(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|(\b\d+(?:\.\d+)?\b)|([A-Za-zА-Яа-я_][A-Za-zА-Яа-я0-9_]*)/g;

  function isFunctionName(name) {
    return FUNCTIONS.has(name.toLowerCase());
  }

  function highlightInto(text, out) {
    let last = 0;
    let m;
    RE.lastIndex = 0;
    while ((m = RE.exec(text)) !== null) {
      if (m.index > last) out.push(escapeHtml(text.slice(last, m.index)));

      if (m[1] !== undefined) {
        out.push('<span class="hl-str">' + escapeHtml(m[1]) + "</span>");
      } else if (m[2] !== undefined) {
        out.push('<span class="hl-comment">' + escapeHtml(m[2]) + "</span>");
      } else if (m[3] !== undefined) {
        out.push('<span class="hl-num">' + m[3] + "</span>");
      } else if (m[4] !== undefined) {
        const word = m[4];
        const lower = word.toLowerCase();
        if (ATOMS.has(lower)) {
          out.push('<span class="hl-atom">' + escapeHtml(word) + "</span>");
        } else if (KEYWORDS.has(lower)) {
          out.push('<span class="hl-kw">' + escapeHtml(word) + "</span>");
        } else if (isFunctionName(lower)) {
          out.push('<span class="hl-fn">' + escapeHtml(word) + "</span>");
        } else {
          out.push(escapeHtml(word));
        }
      }

      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(escapeHtml(text.slice(last)));
  }

  function escapeHtml(s) {
    return s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function highlightScriptAr(root) {
    const scope = root || document;
    const blocks = scope.querySelectorAll("pre code");
    blocks.forEach(block => {
      if (block.dataset.hl === "1") return;
      const text = block.textContent;
      const out = [];
      highlightInto(text, out);
      block.innerHTML = out.join("");
      block.dataset.hl = "1";
    });
  }

  window.highlightScriptAr = highlightScriptAr;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => highlightScriptAr());
  } else {
    highlightScriptAr();
  }
})();