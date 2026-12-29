// lexer.js — токенизация ScriptAr
//
// CHANGED:
//   • добавлены операторы '^' и '**' (степень)
//   • добавлен оператор '&' (конкатенация как строк)
//   • в TOKEN_RE '%', '^' и '&' — одиночные операторы
//   • '**' стоит в TOKEN_RE ДО '*' (иначе '*' съест первый символ)
//   • добавлено ключевое слово "column" для срезов по имени.
//   • === FORM === добавлены ключевые слова: form, edit, memo, button, close
//   • FIX: добавлена точка '.' в TOKEN_RE как оператор —
//     без неё form.name1(...) не токенизируется (точка пропускалась).
//
// Комментарии:
//   # ...          до конца строки
//   // ...         до конца строки
//   /* ... */      блочный

const TOKEN_RE = /(\s+)|(\d+(?:\.\d+)?)|([A-Za-zА-Яа-я_][A-Za-zА-Яа-я0-9_]*)|("(?:\\.|[^"\\])*")|(\*\*|==|!=|<=|>=|[\[\],();=+\-*/<>:{}%^&.])/g;

const KEYWORDS = new Set([
  // -------- литералы и маркеры --------
  "print", "println",
  "az", "za",
  "all", "last", "end", "none",
  "column",

  // -------- циклы и условия --------
  "if", "else", "while", "for", "to", "step", "break",
  "do", "then",

  // -------- логические операторы --------
  "and", "or", "not",

  // -------- modifiers (для filterif/deleteif/find/insertif) --------
  "inside", "ignore",
  "rows", "cols",
  "before", "after",

  // -------- агрегация / оконные / join --------
  "by", "agg", "having", "order", "on", "how", "suffixes", "names",
  "coef", "only", "approx", "percent", "skip",

  // -------- joinarray --------
  "vertical", "horizontal",

  // -------- join how --------
  "left", "inner", "right", "outer",

  // -------- anomaly --------
  "iqr", "zscore", "percentile",

  // -------- chart / report опции --------
  "bins", "title", "xlabel", "ylabel", "color", "save", "static",

  // === FORM ===
  "form", "edit", "memo", "button", "close",
]);

function _unescapeString(s) {
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch !== "\\") {
      out += ch;
      continue;
    }
    const next = s[i + 1];
    if (next === undefined) {
      out += "\\";
      break;
    }
    switch (next) {
      case '"':  out += '"';  i++; break;
      case "'":  out += "'";  i++; break;
      case "\\": out += "\\"; i++; break;
      case "n":  out += "\n"; i++; break;
      case "t":  out += "\t"; i++; break;
      case "r":  out += "\r"; i++; break;
      case "0":  out += "\0"; i++; break;
      default:
        out += "\\" + next;
        i++;
        break;
    }
  }
  return out;
}

function lex(src) {
  const tokens = [];
  let i = 0;
  let line = 1;
  const n = src.length;

  while (i < n) {
    const ch = src[i];
    const next = src[i + 1];

    // ---------- # комментарий до конца строки ----------
    if (ch === "#") {
      while (i < n && src[i] !== "\n") i++;
      continue;
    }

    // ---------- // комментарий до конца строки ----------
    if (ch === "/" && next === "/") {
      i += 2;
      while (i < n && src[i] !== "\n") i++;
      continue;
    }

    // ---------- /* ... */ блочный ----------
    if (ch === "/" && next === "*") {
      const startLine = line;
      i += 2;
      let closed = false;
      while (i < n - 1) {
        if (src[i] === "*" && src[i + 1] === "/") {
          i += 2;
          closed = true;
          break;
        }
        if (src[i] === "\n") line++;
        i++;
      }
      if (!closed) {
        throw new ScriptArError("UNCLOSED_COMMENT", {}, startLine);
      }
      continue;
    }

    // ---------- пробелы ----------
    if (ch === "\n") { line++; i++; continue; }
    if (ch === " " || ch === "\t" || ch === "\r") { i++; continue; }

    TOKEN_RE.lastIndex = i;
    const m = TOKEN_RE.exec(src);
    if (!m) {
      throw new ScriptArError(
        "UNEXPECTED_TOKEN",
        { got: JSON.stringify(src[i]) },
        line
      );
    }

    const [whole, ws, num, ident, str, op] = m;
    const tokLine = line;
    for (const c of whole) if (c === "\n") line++;
    i = TOKEN_RE.lastIndex;

    if (ws) continue;

    if (num) {
      tokens.push({
        kind: "NUMBER",
        value: num.includes(".") ? parseFloat(num) : parseInt(num, 10),
        line: tokLine,
      });
    }
    else if (ident) {
      const lower = ident.toLowerCase();
      tokens.push({
        kind: KEYWORDS.has(lower) ? "KEYWORD" : "IDENT",
        value: lower,
        line: tokLine,
      });
    }
    else if (str) {
      const raw = str.slice(1, -1);
      tokens.push({ kind: "STRING", value: _unescapeString(raw), line: tokLine });
    }
    else if (op) {
      tokens.push({ kind: "OP", value: op, line: tokLine });
    }
  }

  tokens.push({ kind: "EOF", value: null, line });
  return tokens;
}