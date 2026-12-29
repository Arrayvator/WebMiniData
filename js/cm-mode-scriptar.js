// cm-mode-scriptar.js — режим подсветки ScriptAr для CodeMirror 5
//
// ВАЖНО: файл попадает в export-плеер (scriptar-result.html), где
// CodeMirror НЕ подключён. Поэтому весь код обёрнут в проверку
// typeof CodeMirror !== "undefined" — иначе ReferenceError прервёт
// весь встроенный <script>-блок и ядро не выполнится.

(function () {
  "use strict";

  if (typeof CodeMirror === "undefined") {
    // Плеер: CodeMirror нет — тихо выходим, ничего не ломаем.
    return;
  }

  CodeMirror.defineMode("scriptar", function () {
    const KEYWORDS = new Set([
      "if", "else", "for", "while", "to", "step", "break",
      "do", "then", "print", "println",
      "and", "or", "not",
      // === FORM ===
      "form",
    ]);
    const ATOMS = new Set([
      "all", "last", "end", "none",
      "az", "za",
    ]);

    // === FORM ===  виджеты формы — подсвечиваем как функции ("def")
    const FORM_WIDGETS = new Set([
      "edit", "memo", "button", "close",
    ]);

    function isFunction(word) {
      if (typeof registry !== "undefined" && registry.has(word)) return true;
      return false;
    }

    return {
      startState: function () {
        return {
          inString: false,
          stringChar: null,
          inBlockComment: false,
        };
      },

      token: function (stream, state) {
        if (state.inBlockComment) {
          while (!stream.eol()) {
            if (stream.match("*/")) {
              state.inBlockComment = false;
              return "comment";
            }
            stream.next();
          }
          return "comment";
        }

        if (state.inString) {
          while (!stream.eol()) {
            const ch = stream.next();
            if (ch === "\\") {
              stream.next();
              continue;
            }
            if (ch === state.stringChar) {
              state.inString = false;
              state.stringChar = null;
              break;
            }
          }
          return "string";
        }

        if (stream.eatSpace()) return null;

        if (stream.match("/*")) {
          let found = false;
          while (!stream.eol()) {
            if (stream.match("*/")) {
              found = true;
              break;
            }
            stream.next();
          }
          if (!found) state.inBlockComment = true;
          return "comment";
        }

        if (stream.match("//")) {
          stream.skipToEnd();
          return "comment";
        }

        if (stream.peek() === "#") {
          stream.skipToEnd();
          return "comment";
        }

        const ch = stream.peek();
        if (ch === '"' || ch === "'") {
          stream.next();
          state.inString = true;
          state.stringChar = ch;
          return "string";
        }

        if (/[0-9]/.test(ch)) {
          stream.match(/^\d+(?:\.\d+)?/);
          return "number";
        }

        if (stream.match(/^(==|!=|<=|>=)/)) return "operator";
        if (stream.match(/^[\[\],();=+\-*/<>:{}]/)) return "punctuation";

        if (/[A-Za-zА-Яа-я_]/.test(ch)) {
          const word = stream.match(/^[A-Za-zА-Яа-я_][A-Za-zА-Яа-я0-9_]*/)[0];
          const lower = word.toLowerCase();

          const rest = stream.string.slice(stream.pos);

          // === FORM ===  виджеты формы — как функции
          if (FORM_WIDGETS.has(lower)) return "def";

          // обычные функции (registry) + скобка после
          if (isFunction(lower) && /^\s*\(/.test(rest)) return "def";

          if (KEYWORDS.has(lower)) return "keyword";
          if (ATOMS.has(lower)) return "atom";

          return "variable";
        }

        stream.next();
        return null;
      },
    };
  });

  CodeMirror.defineMIME("text/x-scriptar", "scriptar");
})();