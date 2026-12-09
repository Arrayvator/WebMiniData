// autocomplete.js — автодополнение: функции из registry + спецвыражения
// (print / println / case и их алиасы).
//
// ВАЖНО: файл попадает в export-плеер, где CodeMirror НЕ подключён.
// Всё, что обращается к CodeMirror, обёрнуто в проверку.

// Спецвыражения, которые НЕ в registry, но должны быть в подсказке.
// key   — то, что вставляется в код (реальное имя в ScriptAr)
// aliases — русские алиасы (только для подсказки!)
// short — краткое описание
const _SCRIPTAR_SPECIAL_HINTS = [
  {
    key: "case",
    aliases: ["выбор"],
    short: {
      ru: "Условное выражение (поэлементно)",
      en: "Conditional expression (element-wise)",
    },
  },
];

function scriptArHints(cm, options) {
  const cursor = cm.getCursor();
  const line = cm.getLine(cursor.line);
  const before = line.slice(0, cursor.ch);

  // Разрешаем ввод кириллицы для алиасов
  const m = before.match(/[A-Za-zА-Яа-я_][A-Za-zА-Яа-я0-9_]*$/);
  if (!m) return null;

  const typed = m[0];
  const from = { line: cursor.line, ch: cursor.ch - typed.length };
  const typedLower = typed.toLowerCase();

  const results = [];
  const lang = (typeof getLang === "function") ? getLang() : "ru";

  if (typeof registry !== "undefined") {
    for (const item of registry.list()) {
      const name = item.name;
      const desc = item.short[lang] || item.short["ru"] || "";

      // 1. Совпадение по имени функции
      if (name.startsWith(typedLower)) {
        results.push({
          text: name,
          displayText: desc ? `${name} — ${desc}` : name,
          className: "hint-fn",
        });
      }

      // 2. Совпадение по алиасу
      for (const alias of item.aliases) {
        if (alias.startsWith(typedLower)) {
          results.push({
            text: name, // при выборе вставляется настоящее имя
            displayText: desc ? `${alias} → ${name} — ${desc}` : `${alias} → ${name}`,
            className: "hint-alias",
          });
          break;
        }
      }
    }
  }

  // 3. Спецвыражения (case и т.п.) — вне registry
  for (const sp of _SCRIPTAR_SPECIAL_HINTS) {
    const desc = sp.short[lang] || sp.short["ru"] || "";

    if (sp.key.startsWith(typedLower)) {
      results.push({
        text: sp.key,
        displayText: desc ? `${sp.key} — ${desc}` : sp.key,
        className: "hint-kw",
      });
    }

    for (const alias of (sp.aliases || [])) {
      if (alias.toLowerCase().startsWith(typedLower)) {
        results.push({
          text: sp.key,
          displayText: desc ? `${alias} → ${sp.key} — ${desc}` : `${alias} → ${sp.key}`,
          className: "hint-alias",
        });
        break;
      }
    }
  }

  // 4. print / println (если нет в реестре)
  for (const kw of ["print", "println"]) {
    if (kw.startsWith(typedLower)) {
      if (!results.some(r => r.text === kw)) {
        results.push({
          text: kw,
          displayText: kw,
          className: "hint-kw",
        });
      }
    }
  }

  if (results.length === 0) return null;

  return {
    list: results,
    from,
    to: cursor,
  };
}

(function injectHintStyles() {
  if (typeof document === "undefined") return;
  if (document.getElementById("sa-hint-styles")) return;

  const style = document.createElement("style");
  style.id = "sa-hint-styles";
  style.textContent = `
    .CodeMirror-hint .hint-kw      { color: #f92672; }
    .CodeMirror-hint .hint-fn      { color: #66d9ee; }
    .CodeMirror-hint .hint-alias   { color: #888; }
  `;
  document.head.appendChild(style);
})();

if (typeof CodeMirror !== "undefined") {
  CodeMirror.registerHelper("hint", "scriptar", scriptArHints);
}