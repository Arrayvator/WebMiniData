// export.js — экспорт кода пользователя в один HTML («плеер»).
//
// Источники runtime-файлов (в порядке приоритета):
//   1) <script type="text/plain" id="src-..."> — есть в собранном
//      scriptar-standalone.html (сборка build.js). Работает на file://.
//   2) fetch("js/...") — только на http(s)://.
//
// В результат попадают:
//   • RUNTIME_FILES  (ядро: lexer, parser, interp, funcs, ...)
//   • css/player.css (ТОЛЬКО стили плеера)
//
// НЕ попадают:
//   • EDITOR_FILES   (app.js, export.js, runtime-files.js) — UI редактора.
//   • css/style.css  — стили редактора (body{height:100vh}, #output{flex}),
//     которые конфликтуют с обвязкой плеера. Фильтруется в exportToHtml().

function _exportNormPath(path) {
  return String(path)
    .replace(/\\/g, "/")
    .replace(/^\.\//, "")
    .replace(/^\/+/, "");
}

function _runtimeSourceId(path) {
  return "src-" + _exportNormPath(path)
    .replace(/\.(js|css)$/i, "")
    .replace(/[\/.]/g, "-");
}

async function exportToHtml() {
  if (typeof editor === "undefined" || !editor) {
    throw new ScriptArError("EXPORT_EMPTY", {}, null);
  }

  const userCode = editor.getValue();
  if (!userCode.trim())
    throw new ScriptArError("EXPORT_EMPTY", {}, null);

  const runtimeSources = [];
  for (const rawPath of RUNTIME_FILES) {
    const path = _exportNormPath(rawPath);
    const src = await _getRuntimeSource(path);
    if (src === null) {
      if (location.protocol === "file:") {
        throw new ScriptArError("EXPORT_NO_BUILD", {}, null);
      }
      throw new ScriptArError("EXPORT_FETCH_FAILED", { path }, null);
    }
    runtimeSources.push({ path, src });
  }

  const styleSources = [];
  for (const rawPath of STYLE_FILES) {
    const path = _exportNormPath(rawPath);
    if (path === "css/style.css") continue;
    const src = await _getRuntimeSource(path);
    if (src !== null) styleSources.push({ path, src });
  }

  const html = _buildExportHtml(userCode, runtimeSources, styleSources);

  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "webminidata-result.html";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function _getRuntimeSource(path) {
  const normalized = _exportNormPath(path);

  const id = _runtimeSourceId(normalized);
  const el = document.getElementById(id);
  if (el && el.textContent) return el.textContent;

  const rawId = "src-" + String(path)
    .replace(/\.(js|css)$/i, "")
    .replace(/[\/.]/g, "-");
  if (rawId !== id) {
    const elRaw = document.getElementById(rawId);
    if (elRaw && elRaw.textContent) return elRaw.textContent;
  }

  if (location.protocol !== "file:") {
    try {
      const resp = await fetch(normalized);
      if (resp.ok) return await resp.text();
    } catch {}
  }

  return null;
}

function _buildExportHtml(userCode, runtimeSources, styleSources) {
  const escScript = s => s.replace(/<\/script>/gi, "<\\/script>");
  const escStyle  = s => s.replace(/<\/style>/gi, "<\\/style>");

  const runtimeJs = runtimeSources.map(x => {
    const safeSrc = escScript(x.src);
    return [
      `<script data-src="${x.path}">`,
      `\n/* ==== ${x.path} ==== */\n`,
      safeSrc,
      `\n<\/script>`,
    ].join("\n");
  }).join("\n");

  const runtimeCss = styleSources
    .map(x => `\n/* ==== ${x.path} ==== */\n` + escStyle(x.src))
    .join("\n");

  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>WebMiniData — результат</title>

<!-- Стили плеера (css/player.css). css/style.css сюда НЕ включён. -->
<style>
${runtimeCss}

/* ---------- Обвязка плеера ---------- */
* { box-sizing: border-box; }
body {
  margin: 0; min-height: 100vh;
  font-family: system-ui, sans-serif;
  background: #1e1e1e; color: #ddd;
  padding: 24px;
  display: flex; flex-direction: column; gap: 16px;
}
h1 { font-size: 16px; font-weight: 600; color: #eee; margin: 0; }

.result-toolbar {
  display: flex; align-items: center; gap: 10px;
  flex-wrap: wrap;
}
.result-toolbar button {
  background: #0a84ff; color: #fff; border: 0; border-radius: 6px;
  padding: 10px 18px; font-size: 14px; cursor: pointer;
}
.result-toolbar button:hover { background: #0066cc; }
.result-toolbar button:disabled { background: #444; cursor: default; }
.result-status { color: #888; font-size: 13px; }

#output {
  font-family: ui-monospace, Consolas, monospace;
  font-size: 14px; background: #151515; color: #b5e8b5;
  padding: 16px; border-radius: 6px;
  white-space: pre-wrap; line-height: 1.5;
  border: 1px solid #333;
  min-height: 60px;
}
#output .err { color: #ff6b6b; }
</style>
</head>
<body>

<h1>WebMiniData — результат</h1>

<div class="result-toolbar">
  <button id="runBtn" type="button">▶ Запустить</button>
  <span class="result-status" id="statusText">Нажмите «Запустить»</span>
</div>

<div id="output"></div>

<!-- printshow: модальное окно с таблицами -->
<div id="printshowOverlay" hidden>
  <div class="ps-console-header">
    <button class="ps-btn ps-btn-back" type="button" data-ps-back
            title="Вернуться в редактор">← Назад</button>
    <span class="ps-console-title">Таблицы</span>
    <span style="flex:1"></span>
    <button class="ps-btn" type="button" data-ps-clear
            title="Очистить все таблицы">Очистить</button>
    <button class="ps-btn" type="button" data-ps-download-all-txt
            title="Скачать все таблицы в .txt">⬇ .txt</button>
    <button class="ps-btn" type="button" data-ps-download-all-csv
            title="Скачать все таблицы в .csv">⬇ .csv</button>
    <button class="ps-btn" type="button" data-ps-download-all-xlsx
            title="Скачать все таблицы в .xlsx">⬇ .xlsx</button>
    <button class="ps-btn" type="button" data-ps-close
            title="Закрыть (Esc)">✕</button>
  </div>
  <div id="printshowBody"></div>
</div>

<!-- Внешние библиотеки (нужны для excel / chart / report / sqlite) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"><\/script>
<script src="https://cdn.plot.ly/plotly-2.27.0.min.js"><\/script>

<!-- Ядро WebMiniData: каждый файл в своём <script> (без try/catch!) -->
${runtimeJs}

<!-- Запуск по кнопке -->
<script>
(function () {
  const out = document.getElementById("output");
  const btn = document.getElementById("runBtn");
  const status = document.getElementById("statusText");
  const userCode = ${JSON.stringify(userCode)};

  // Диагностика: видно в консоли плеера.
  console.log("[WebMiniData] userCode length:", userCode.length);
  console.log("[WebMiniData] userCode preview:", userCode.slice(0, 200));

  function log(msg) {
    out.textContent += msg + "\\n";
  }

  function checkRuntime() {
    const missing = [];
    try { if (typeof lex !== "function") missing.push("lex"); } catch (e) { missing.push("lex"); }
    try { if (typeof Parser !== "function") missing.push("Parser"); } catch (e) { missing.push("Parser"); }
    try { if (typeof Interp !== "function") missing.push("Interp"); } catch (e) { missing.push("Interp"); }
    try { if (typeof Matr !== "function") missing.push("Matr"); } catch (e) { missing.push("Matr"); }
    try { if (typeof registry === "undefined") missing.push("registry"); } catch (e) { missing.push("registry"); }
    try { if (typeof ScriptArError !== "function") missing.push("ScriptArError"); } catch (e) { missing.push("ScriptArError"); }
    return missing;
  }

  btn.addEventListener("click", async () => {
    out.textContent = "";
    btn.disabled = true;

    const missing = checkRuntime();
    if (missing.length) {
      out.innerHTML =
        '<span class="err">Ошибка загрузки ядра WebMiniData.\\n' +
        'Не загружены: ' + missing.join(", ") + '\\n\\n' +
        'Проверьте консоль браузера — там должны быть сообщения ' +
        '[WebMiniData] ... failed.\\n' +
        'Скорее всего, при сборке плеера потерян один из runtime-файлов.</span>';
      status.textContent = "Ошибка";
      btn.disabled = false;
      return;
    }

    status.textContent = "Выполняется…";

    try {
      const tokens = lex(userCode);
      const ast = new Parser(tokens).program();
      const interp = new Interp(log);
      window.lastInterp = interp;
      await interp.run(ast);
      status.textContent = "Готово";
    } catch (err) {
      const span = document.createElement("span");
      span.className = "err";
      if (err instanceof ScriptArError) {
        span.textContent = err.toString();
      } else {
        span.textContent = "Error: " + (err && err.message ? err.message : err);
      }
      out.appendChild(span);
      status.textContent = "Ошибка";
    } finally {
      btn.disabled = false;
    }
  });
})();
<\/script>

</body>
</html>`;
}