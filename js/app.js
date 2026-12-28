function initApp() {
  const textarea = document.getElementById("editor");
  if (!textarea) {
    console.warn("app.js: #editor not found — init cancelled");
    return;
  }
  if (editor) return;

  // Страховка: если CodeMirror ещё не загрузился (CDN с defer/медленный),
  // ждём его появления, потом инициализируем.
  if (typeof CodeMirror === "undefined") {
    let tries = 0;
    const timer = setInterval(() => {
      tries++;
      if (typeof CodeMirror !== "undefined") {
        clearInterval(timer);
        initApp();
      } else if (tries > 200) { // ~20 секунд
        clearInterval(timer);
        console.error("app.js: CodeMirror не загрузился за 20 секунд");
      }
    }, 100);
    return;
  }

  editor = CodeMirror.fromTextArea(textarea, {
    mode: "scriptar",
    theme: "monokai",
    lineNumbers: true,
    autoCloseBrackets: true,
    matchBrackets: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    lineWrapping: false,
    viewportMargin: Infinity,
    extraKeys: {
      "Ctrl-Space": "autocomplete",
      "Ctrl-Z": (cm) => cm.undo(),
      "Ctrl-Y": (cm) => cm.redo(),
      "Ctrl-Shift-Z": (cm) => cm.redo(),
      "Ctrl-F": () => doFind(),
      "Ctrl-H": () => doReplace(),
      "Ctrl-G": () => doGotoLine(),
      "Tab": (cm) => {
        if (cm.state.completionActive) {
          cm.state.completionActive.pick();
          return;
        }
        cm.replaceSelection("    ");
      },
    },
  });

  editor.on("inputRead", (cm, change) => {
    if (change.origin !== "+input") return;
    const last = change.text[0];
    if (!last) return;
    if (!/[A-Za-zА-Яа-я_]/.test(last[last.length - 1])) return;
    cm.showHint({ hint: scriptArHints, completeSingle: false });
  });

  editor.on("change", () => {
    _syncActiveSheetCode();
    _saveSheetsToStorage();
  });

  editor.setSize("100%", "100%");

  // Загружаем настройки. Если настроек нет, loadSettings() вернет дефолтные.
  currentSettings = loadSettings();

  // Принудительно ставим английский язык, если в localStorage не было выбора
  if (!localStorage.getItem("scriptar.settings")) {
      currentSettings.language = 'en';
  }

  applyAll(editor, currentSettings);
  applyI18n();

  initSheets();

  _updateWorkingFolderDisplay();

  document.addEventListener("click", (e) => {
    const menu = document.getElementById("editMenu");
    if (!menu) return;
    if (!menu.classList.contains("open")) return;
    if (menu.contains(e.target)) return;
    if (e.target.closest(".dropdown")) return;
    menu.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("editMenu")?.classList.remove("open");
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveFile();
    }
  });

  const wrapper = editor.getWrapperElement();
  wrapper.addEventListener("click", (e) => {
    if (editor.somethingSelected()) return;
    if (editor.state.completionActive) return;

    const pos = editor.getCursor();
    const line = editor.getLine(pos.line) || "";
    if (!line) return;

    const re = /[A-Za-zА-Яа-я_][A-Za-zА-Яа-я0-9_]*/g;
    let word = null;
    let m;
    while ((m = re.exec(line)) !== null) {
      const start = m.index;
      const end = start + m[0].length;
      if (pos.ch >= start && pos.ch <= end) { word = m[0]; break; }
      if (start > pos.ch) break;
    }
    if (!word) return;

    const key = word.toLowerCase();

    if (window.SCRIPTAR_HELP_INDEX) {
      for (const group of window.SCRIPTAR_HELP_INDEX.groups) {
        const item = group.items.find(it => String(it.fn).toLowerCase() === key);
        if (item && item.file) {
          e.preventDefault();
          const isEn = (typeof getLang === "function" ? getLang() : "en") === "en";
          const url = `help/${item.file}?lang=${isEn ? "en" : "ru"}`;

          const helpLink = document.getElementById("help-link");
          if (helpLink) {
            helpLink.href = url;
            helpLink.click();
          } else {
            window.open(url, "_blank");
          }

          setTimeout(() => editor.focus(), 0);
          return;
        }
      }
    }
  });
}



// app.js — UI: запуск / открытие / сохранение / меню Правка / настройки / экспорт / рабочая папка / листы
let editor = null;
let currentSettings = null;
let currentFileName = null;
let currentFileHandle = null;

// Для fallback-режима (file://) храним файлы в памяти
let _fallbackFiles = [];

// Максимальный размер открываемого файла кода — 1 ГБ.
// (Для .csv/.xlsx лимиты заданы отдельно в funcs/csv.js и funcs/excel.js.)
const MAX_OPEN_FILE_BYTES = 1024 * 1024 * 1024; // 1 GB

// ============================================================
// МАНУАЛ (отдельные статические HTML-страницы в папке manual/)
// ============================================================
// Ссылка относительная: manual/manualrus.html или manual/manualen.html.
// Работает и на GitHub Pages, и в распакованном архиве (file://),
// при условии, что папка manual/ лежит рядом с редактором.
function openManual() {
  const lang = (typeof getLang === "function") ? getLang() : "en";
  const file = (lang === "ru") ? "manualrus.html" : "manualen.html";
  window.open("manual/" + file, "_blank", "noopener");
}

function _checkOpenFileSize(file) {
  if (!file || typeof file.size !== "number") return;
  if (file.size > MAX_OPEN_FILE_BYTES) {
    const mb = Math.round(file.size / 1024 / 1024);
    const maxMb = Math.round(MAX_OPEN_FILE_BYTES / 1024 / 1024);
    throw new ScriptArError("FILE_TOO_LARGE", {
      path: file.name,
      size: mb,
      max: maxMb,
    }, null);
  }
}

// ============================================================
// ПРИМЕР КОДА ПО УМОЛЧАНИЮ (на английском)
// ============================================================
const EXAMPLE_CODE = `// WebMiniData is a language for data analytics and table programming, a simple alternative to VBA macros.
// Write simple code, create an executable file via Export, and your code will work without the language.
// Example below:

m = ["Name", "Department", "Age";
     "Anna", "IT", 25;
     "Bob", "HR", 30;
     "Sveta", "IT", 35;
     "Gosha", "HR", 40;
     "Dasha", "IT", 22]

print(m)
print("---")

// Keep only those who are in IT
r = filterif(m[:,2] == "IT") 
print(r)

print("---")

// Keep only those who are NOT in IT
r = filterif(m[:,"Department"] != "IT")  
print(r)`;

const SHEETS_KEY = "scriptar.sheets";
const ACTIVE_SHEET_KEY = "scriptar.activeSheet";

let _sheets = [];        // [{ id, title, code }]
let _activeSheetId = null;
let _sheetSeq = 0;

// ============================================================
// РАБОЧАЯ ПАПКА
// ============================================================
const FS_WORKING_DIR_KEY = "scriptar.workingDir";

function _canPickDirectory() {
  return (
    typeof window.showDirectoryPicker === "function" &&
    window.isSecureContext === true
  );
}

function _canPickFileWithStartIn() {
  return (
    typeof window.showOpenFilePicker === "function" &&
    window.isSecureContext === true
  );
}

async function _getWorkingDirHandle() {
  if (typeof fsHandleGet !== "function") return null;
  try {
    const handle = await fsHandleGet(FS_WORKING_DIR_KEY);
    if (!handle) return null;
    if (typeof handle.queryPermission === "function") {
      const q = await handle.queryPermission({ mode: "readwrite" });
      if (q === "granted") return handle;
      if (q === "prompt") return handle;
      await fsHandleDel(FS_WORKING_DIR_KEY);
      return null;
    }
    return handle;
  } catch {
    return null;
  }
}

async function chooseWorkingFolder() {
  const lang = (typeof getLang === "function") ? getLang() : "en";

  // --- Вариант 1: Современный браузер + http://localhost ---
  if (_canPickDirectory()) {
    try {
      const handle = await window.showDirectoryPicker({
        mode: "readwrite",
        startIn: "documents",
      });
      if (!handle) return;

      await fsHandleSet(FS_WORKING_DIR_KEY, handle);
      try {
        localStorage.setItem("scriptar.workingDirName", handle.name);
      } catch {}

      alert(lang === "en" 
        ? `Folder saved: "${handle.name}".` 
        : `Папка запомнена: "${handle.name}".`);
      _updateWorkingFolderDisplay();
      return;
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("showDirectoryPicker error:", err);
    }
  }

  // --- Вариант 2: Fallback через <input webkitdirectory> (для file://) ---
  const input = document.createElement("input");
  input.type = "file";
  input.webkitdirectory = true;
  input.multiple = true;
  input.style.display = "none";

  input.onchange = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const folderName = files[0].webkitRelativePath.split("/")[0] || "Folder";
    
    // Сохраняем выбранные файлы в память (.wmdata, .txt)
    _fallbackFiles = files.filter(f => /\.(wmdata|txt)$/i.test(f.name));

    try {
      localStorage.setItem("scriptar.workingDirName", folderName);
    } catch {}

    alert(lang === "en"
      ? `Folder saved (in-memory mode): "${folderName}".\nLoaded ${_fallbackFiles.length} code files.\n\nClick "Open" to select a file from this folder.`
      : `Папка запомнена (в памяти): "${folderName}".\nЗагружено файлов кода: ${_fallbackFiles.length}.\n\nНажмите «Открыть», чтобы выбрать файл из этой папки.`);

    _updateWorkingFolderDisplay();
    document.body.removeChild(input);
  };

  document.body.appendChild(input);
  input.click();
}

function _updateWorkingFolderDisplay() {
  const el = document.getElementById("workingFolderDisplay");
  if (!el) return;
  try {
    const name = localStorage.getItem("scriptar.workingDirName");
    if (name) {
      el.textContent = "📁 " + name;
      el.style.color = "#b5e8b5";
      el.title = "Working folder: " + name;
    } else {
      el.textContent = "";
      el.title = "";
    }
  } catch {}
}

async function _withWorkingDir(options) {
  if (!_canPickFileWithStartIn()) return options;
  const handle = await _getWorkingDirHandle();
  if (!handle) return options;
  return { ...options, startIn: handle };
}

// ============================================================
// ЛИСТЫ: создание, переключение, закрытие, сохранение
// ============================================================
function _newSheetId() {
  _sheetSeq += 1;
  return "sheet_" + Date.now() + "_" + _sheetSeq;
}

function _defaultSheets(loadExample) {
  const code = loadExample ? EXAMPLE_CODE : "";
  return [{ id: _newSheetId(), title: "Sheet 1", code }];
}

function _loadSheetsFromStorage(loadExample) {
  try {
    const raw = localStorage.getItem(SHEETS_KEY);
    if (!raw) return _defaultSheets(loadExample);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return _defaultSheets(loadExample);
    
    // Если loadExample включен, но сохранённые листы пустые, мы можем подставить пример
    // в первый лист, если он пустой.
    const sheets = parsed.map((s, i) => ({
      id: s.id || _newSheetId(),
      title: s.title || ("Sheet " + (i + 1)),
      code: typeof s.code === "string" ? s.code : "",
    }));

    if (loadExample && sheets.length > 0 && sheets[0].code.trim() === "") {
      sheets[0].code = EXAMPLE_CODE;
    }

    return sheets;
  } catch {
    return _defaultSheets(loadExample);
  }
}

function _saveSheetsToStorage() {
  try {
    localStorage.setItem(SHEETS_KEY, JSON.stringify(_sheets));
    if (_activeSheetId) localStorage.setItem(ACTIVE_SHEET_KEY, _activeSheetId);
  } catch {}
}

function _renderSheetTabs() {
  const bar = document.getElementById("sheetTabs");
  if (!bar) return;
  bar.innerHTML = "";

  for (const sh of _sheets) {
    const tab = document.createElement("div");
    tab.className = "sheet-tab" + (sh.id === _activeSheetId ? " active" : "");
    tab.dataset.id = sh.id;

    const title = document.createElement("span");
    title.className = "tab-title";
    title.textContent = sh.title;
    title.title = sh.title;
    tab.appendChild(title);

    if (_sheets.length > 1) {
      const close = document.createElement("button");
      close.className = "tab-close";
      close.type = "button";
      close.textContent = "✕";
      close.title = "Close sheet";
      close.onclick = (e) => {
        e.stopPropagation();
        closeSheet(sh.id);
      };
      tab.appendChild(close);
    }

    tab.onclick = () => switchSheet(sh.id);
    tab.ondblclick = (e) => {
      e.stopPropagation();
      renameSheet(sh.id);
    };

    bar.appendChild(tab);
  }

  // Кнопка «+» для добавления нового листа (вместо кнопки в header)
  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "sheet-tab-add";
  addBtn.textContent = "+";
  addBtn.title = "New sheet";
  addBtn.onclick = () => newSheet();
  bar.appendChild(addBtn);
}

function _syncActiveSheetCode() {
  if (!editor || !_activeSheetId) return;
  const sh = _sheets.find(s => s.id === _activeSheetId);
  if (sh) sh.code = editor.getValue();
}

function switchSheet(id) {
  if (id === _activeSheetId) return;
  _syncActiveSheetCode();

  const sh = _sheets.find(s => s.id === id);
  if (!sh) return;

  _activeSheetId = id;
  if (editor) editor.setValue(sh.code || "");
  _renderSheetTabs();
  _saveSheetsToStorage();
  currentFileName = null;
  currentFileHandle = null;
  updateFileNameDisplay();
}

function newSheet() {
  _syncActiveSheetCode();

  const n = _sheets.length + 1;
  const sh = { id: _newSheetId(), title: "Sheet " + n, code: "" };
  _sheets.push(sh);
  _activeSheetId = sh.id;

  if (editor) editor.setValue("");
  _renderSheetTabs();
  _saveSheetsToStorage();

  currentFileName = null;
  currentFileHandle = null;
  updateFileNameDisplay();
  if (editor) editor.focus();
}

function closeSheet(id) {
  if (_sheets.length <= 1) return;

  const idx = _sheets.findIndex(s => s.id === id);
  if (idx < 0) return;

  if (id === _activeSheetId) _syncActiveSheetCode();

  _sheets.splice(idx, 1);

  if (_activeSheetId === id) {
    const next = _sheets[Math.max(0, idx - 1)];
    _activeSheetId = next.id;
    if (editor) editor.setValue(next.code || "");
    currentFileName = null;
    currentFileHandle = null;
    updateFileNameDisplay();
  }

  _renderSheetTabs();
  _saveSheetsToStorage();
}

function renameSheet(id) {
  const sh = _sheets.find(s => s.id === id);
  if (!sh) return;
  const name = prompt("Sheet name:", sh.title);
  if (!name) return;
  sh.title = name.trim() || sh.title;
  _renderSheetTabs();
  _saveSheetsToStorage();
}

function initSheets() {
  const loadExample = currentSettings ? currentSettings.loadExample !== false : true;
  _sheets = _loadSheetsFromStorage(loadExample);

  let activeId = null;
  try { activeId = localStorage.getItem(ACTIVE_SHEET_KEY); } catch {}
  if (!activeId || !_sheets.some(s => s.id === activeId)) {
    activeId = _sheets[0].id;
  }
  _activeSheetId = activeId;

  const sh = _sheets.find(s => s.id === _activeSheetId) || _sheets[0];
  
  // Если это первый запуск и в настройках включен пример, принудительно вставляем его
  if (loadExample && sh.code.trim() === "") {
      sh.code = EXAMPLE_CODE;
  }

  if (editor) editor.setValue(sh.code || "");

  _renderSheetTabs();
  _saveSheetsToStorage();
}

// ============================================================
// ПРИМЕНЕНИЕ ГАЛОЧКИ «ВСТАВЛЯТЬ ПРИМЕР КОДА»
// ============================================================
function applyLoadExampleSetting() {
  if (!editor) return;
  const enabled = !currentSettings || currentSettings.loadExample !== false;

  _syncActiveSheetCode();

  const sh = _sheets.find(s => s.id === _activeSheetId);
  if (!sh) return;

  const current = editor.getValue();
  const isEmpty = current.trim() === "";
  const isExactlyExample = current === EXAMPLE_CODE;

  if (enabled && isEmpty) {
    editor.setValue(EXAMPLE_CODE);
    _syncActiveSheetCode();
    _saveSheetsToStorage();
  } else if (!enabled && isExactlyExample) {
    editor.setValue("");
    _syncActiveSheetCode();
    _saveSheetsToStorage();
  }
}

// ============================================================
// ИНИЦИАЛИЗАЦИЯ (вызывается по scriptar-ready из index.html)
// ============================================================
function initApp() {
  const textarea = document.getElementById("editor");
  if (!textarea) {
    console.warn("app.js: #editor not found — init cancelled");
    return;
  }
  if (editor) return;

  editor = CodeMirror.fromTextArea(textarea, {
    mode: "scriptar",
    theme: "monokai",
    lineNumbers: true,
    autoCloseBrackets: true,
    matchBrackets: true,
    indentUnit: 4,
    tabSize: 4,
    indentWithTabs: false,
    lineWrapping: false,
    viewportMargin: Infinity,
    extraKeys: {
      "Ctrl-Space": "autocomplete",
      "Ctrl-Z": (cm) => cm.undo(),
      "Ctrl-Y": (cm) => cm.redo(),
      "Ctrl-Shift-Z": (cm) => cm.redo(),
      "Ctrl-F": () => doFind(),
      "Ctrl-H": () => doReplace(),
      "Ctrl-G": () => doGotoLine(),
      "Tab": (cm) => {
        if (cm.state.completionActive) {
          cm.state.completionActive.pick();
          return;
        }
        cm.replaceSelection("    ");
      },
    },
  });

  editor.on("inputRead", (cm, change) => {
    if (change.origin !== "+input") return;
    const last = change.text[0];
    if (!last) return;
    if (!/[A-Za-zА-Яа-я_]/.test(last[last.length - 1])) return;
    cm.showHint({ hint: scriptArHints, completeSingle: false });
  });

  editor.on("change", () => {
    _syncActiveSheetCode();
    _saveSheetsToStorage();
  });

  editor.setSize("100%", "100%");

  // Загружаем настройки. Если настроек нет, loadSettings() вернет дефолтные.
  currentSettings = loadSettings();
  
  // Принудительно ставим английский язык, если в localStorage не было выбора
  if (!localStorage.getItem("scriptar.settings")) {
      currentSettings.language = 'en';
  }

  applyAll(editor, currentSettings);
  applyI18n();

  initSheets();

  _updateWorkingFolderDisplay();

  document.addEventListener("click", (e) => {
    const menu = document.getElementById("editMenu");
    if (!menu) return;
    if (!menu.classList.contains("open")) return;
    if (menu.contains(e.target)) return;
    if (e.target.closest(".dropdown")) return;
    menu.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.getElementById("editMenu")?.classList.remove("open");
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      saveFile();
    }
  });

  const wrapper = editor.getWrapperElement();
  wrapper.addEventListener("click", (e) => {
    if (editor.somethingSelected()) return;
    if (editor.state.completionActive) return;

    const pos = editor.getCursor();
    const line = editor.getLine(pos.line) || "";
    if (!line) return;

    const re = /[A-Za-zА-Яа-я_][A-Za-zА-Яа-я0-9_]*/g;
    let word = null;
    let m;
    while ((m = re.exec(line)) !== null) {
      const start = m.index;
      const end = start + m[0].length;
      if (pos.ch >= start && pos.ch <= end) { word = m[0]; break; }
      if (start > pos.ch) break;
    }
    if (!word) return;
    
    const key = word.toLowerCase();

    if (window.SCRIPTAR_HELP_INDEX) {
      for (const group of window.SCRIPTAR_HELP_INDEX.groups) {
        const item = group.items.find(it => String(it.fn).toLowerCase() === key);
        if (item && item.file) {
          e.preventDefault();
          const isEn = (typeof getLang === "function" ? getLang() : "en") === "en";
          const url = `help/${item.file}?lang=${isEn ? "en" : "ru"}`;
          
          const helpLink = document.getElementById("help-link");
          if (helpLink) {
            helpLink.href = url;
            helpLink.click();
          } else {
            window.open(url, "_blank");
          }
          
          setTimeout(() => editor.focus(), 0);
          return;
        }
      }
    }
  });
}

if (typeof CodeMirror !== "undefined" && document.readyState !== "loading") {
  if (window.SCRIPTAR_READY) {
    initApp();
  } else {
    document.addEventListener("scriptar-ready", initApp, { once: true });
  }
} else {
  document.addEventListener("scriptar-ready", initApp, { once: true });
}

// ============================================================
// ОТКРЫТИЕ ФАЙЛА
// ============================================================
async function openFileClick() {
  if (typeof window.showOpenFilePicker === "function") {
    try {
      const options = await _withWorkingDir({
        types: [{ description: "WebMiniData files", accept: { "text/plain": [".wmdata", ".txt"] } }],
        multiple: false,
      });
      const [handle] = await window.showOpenFilePicker(options);
      const file = await handle.getFile();
      _checkOpenFileSize(file);
      const text = await file.text();
      editor.setValue(text);
      currentFileName = file.name;
      currentFileHandle = handle;
      updateFileNameDisplay();
      _syncActiveSheetCode();
      _saveSheetsToStorage();
    } catch (err) {
      if (err.name === "AbortError") return;
      if (err instanceof ScriptArError) { alert(err.toString()); return; }
      console.error("showOpenFilePicker error:", err);
    }
  } else if (_fallbackFiles.length > 0) {
    const names = _fallbackFiles.map((f, i) => `${i + 1}. ${f.name}`).join("\n");
    const choice = prompt(
      `Select a file from the folder (enter number):\n\n${names}`, 
      "1"
    );
    if (!choice) return;
    
    const idx = parseInt(choice, 10) - 1;
    if (idx >= 0 && idx < _fallbackFiles.length) {
      const file = _fallbackFiles[idx];
      try {
        _checkOpenFileSize(file);
      } catch (err) {
        if (err instanceof ScriptArError) { alert(err.toString()); return; }
        throw err;
      }
      const text = await file.text();
      editor.setValue(text);
      currentFileName = file.name;
      currentFileHandle = null;
      updateFileNameDisplay();
      _syncActiveSheetCode();
      _saveSheetsToStorage();
    }
  } else {
    document.getElementById("fileInput").click();
  }
}

async function openFile(event) {
  const file = event.target.files[0];
  if (!file) return;
  try {
    _checkOpenFileSize(file);
    const text = await file.text();
    editor.setValue(text);
    currentFileName = file.name;
    currentFileHandle = null;
    updateFileNameDisplay();
    _syncActiveSheetCode();
    _saveSheetsToStorage();
  } catch (err) {
    if (err instanceof ScriptArError) {
      alert(err.toString());
    } else {
      console.error("openFile error:", err);
    }
  } finally {
    event.target.value = "";
  }
}

// ============================================================
// СОХРАНЕНИЕ
// ============================================================
async function saveFile() {
  const src = editor.getValue();
  
  if (currentFileHandle) {
    try {
      const writable = await currentFileHandle.createWritable();
      await writable.write(src);
      await writable.close();
      return;
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("write to handle error:", err);
    }
  }

  if (typeof window.showSaveFilePicker === "function") {
    try {
      const options = await _withWorkingDir({
        suggestedName: currentFileName || "script.wmdata",
        types: [{ description: "WebMiniData files", accept: { "text/plain": [".wmdata", ".txt"] } }],
      });
      const handle = await window.showSaveFilePicker(options);
      const writable = await handle.createWritable();
      await writable.write(src);
      await writable.close();
      
      currentFileName = handle.name;
      currentFileHandle = handle;
      updateFileNameDisplay();
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("showSaveFilePicker error:", err);
      saveWithDialog(src);
    }
  } else {
    saveWithDialog(src);
  }
}

function saveWithDialog(src) {
  const dlg = document.getElementById("saveDialog");
  const input = document.getElementById("saveName");
  input.value = currentFileName || "script.wmdata";
  dlg.returnValue = "";
  dlg.showModal();
  dlg.addEventListener("close", function onClose() {
    dlg.removeEventListener("close", onClose);
    if (dlg.returnValue !== "ok") return;
    
    let name = (input.value || "").trim();
    if (!name) name = "script.wmdata";
    if (!/\.wmdata$/i.test(name)) name += ".wmdata";
    
    currentFileName = name;
    currentFileHandle = null;
    updateFileNameDisplay();
    
    const blob = new Blob([src], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, { once: true });

  setTimeout(() => {
    input.focus();
    const dot = input.value.lastIndexOf(".");
    if (dot > 0) input.setSelectionRange(0, dot);
    else input.select();
  }, 0);
}

function updateFileNameDisplay() {
  const el = document.getElementById("fileNameDisplay");
  if (el) {
    el.textContent = currentFileName || "Untitled";
    el.style.color = currentFileName ? "#b5e8b5" : "#888";
  }
}

// ============================================================
// МЕНЮ, НАСТРОЙКИ, ЭКСПОРТ, ЗАПУСК
// ============================================================
function toggleMenu(e) {
  e.stopPropagation();
  document.getElementById("editMenu").classList.toggle("open");
}
function doUndo() { editor.undo(); document.getElementById("editMenu").classList.remove("open"); }
function doRedo() { editor.redo(); document.getElementById("editMenu").classList.remove("open"); }
function doFind() { document.getElementById("editMenu").classList.remove("open"); editor.execCommand("find"); }
function doReplace() { document.getElementById("editMenu").classList.remove("open"); editor.execCommand("replace"); }
function doGotoLine() {
  document.getElementById("editMenu").classList.remove("open");
  const line = prompt(t("goto_prompt"), "");
  if (!line) return;
  const n = parseInt(line, 10);
  if (isNaN(n) || n < 1) return;
  const total = editor.lineCount();
  const target = Math.min(n, total);
  editor.setCursor({ line: target - 1, ch: 0 });
  editor.focus();
  const coords = editor.cursorCoords(true, "window");
  editor.scrollTo(null, coords.top - 100);
}

function openSettings() {
  const dlg = document.getElementById("settingsDialog");
  const selSize = document.getElementById("setFontSize");
  const selFamily = document.getElementById("setFontFamily");
  const selLang = document.getElementById("setLanguage");
  const chkExample = document.getElementById("setLoadExample");

  selSize.value = String(currentSettings.fontSize);
  selFamily.value = currentSettings.fontFamily;
  selLang.value = currentSettings.language;
  if (chkExample) chkExample.checked = currentSettings.loadExample !== false;

  dlg.returnValue = "";
  dlg.showModal();

  dlg.addEventListener("close", function onClose() {
    dlg.removeEventListener("close", onClose);
    if (dlg.returnValue === "reset") {
      currentSettings = { ...DEFAULT_SETTINGS };
      saveSettings(currentSettings);
      applyAll(editor, currentSettings);
      applyI18n();
      applyLoadExampleSetting();
      return;
    }
    if (dlg.returnValue !== "ok") return;
    currentSettings = {
      fontSize: parseInt(selSize.value, 10) || 14,
      fontFamily: selFamily.value || "Consolas",
      language: selLang.value || "en",
      loadExample: chkExample ? chkExample.checked : true,
    };
    saveSettings(currentSettings);
    applyAll(editor, currentSettings);
    applyI18n();
    applyLoadExampleSetting();
  }, { once: true });
}

async function doExport() {
  const dlg = document.getElementById("exportDialog");
  
  if (!dlg) {
    try { 
      await exportToHtml(); 
    } catch (err) {
      const msg = err instanceof ScriptArError ? err.toString() : `Error: ${err.message}`;
      alert(msg);
    }
    return;
  }

  const btn = document.getElementById("exportConfirmBtn");
  const newBtn = btn.cloneNode(true);
  btn.parentNode.replaceChild(newBtn, btn);

  newBtn.addEventListener("click", async () => {
    dlg.close();
    try {
      await exportToHtml();
    } catch (err) {
      const msg = err instanceof ScriptArError ? err.toString() : `Error: ${err.message}`;
      alert(msg);
    }
  });

  dlg.showModal();
}

function clearOutput() {
  document.getElementById("output").textContent = "";
  if (editor) {
    for (let i = 0; i < editor.lineCount(); i++) {
      editor.removeLineClass(i, "background", "cm-error-line");
    }
  }
}

async function run() {
  _syncActiveSheetCode();
  const src = editor.getValue();
  const out = document.getElementById("output");
  out.textContent = "";
  for (let i = 0; i < editor.lineCount(); i++) {
    editor.removeLineClass(i, "background", "cm-error-line");
  }

  const scrollToBottom = () => {
    out.scrollTop = out.scrollHeight;
  };

  const log = msg => {
    out.textContent += msg + "\n";
    scrollToBottom();
  };

  try {
    const tokens = lex(src);
    const ast = new Parser(tokens).program();
    const interp = new Interp(log);
    window.lastInterp = interp;
    await interp.run(ast);
  } catch (err) {
    const span = document.createElement("span");
    span.className = "err";
    if (err instanceof ScriptArError) {
      span.textContent = err.toString();
      if (err.line) editor.addLineClass(err.line - 1, "background", "cm-error-line");
    } else {
      const prefix = getErrorLang() === "en" ? "Error: " : "Ошибка: ";
      span.textContent = prefix + err.message;
    }
    out.appendChild(span);
    scrollToBottom();
  }
}

// ============================================================
// ОТКРЫТИЕ СПРАВКИ (с передачей текущего языка)
// ============================================================
function openHelpPage() {
  const lang = (typeof getLang === "function") ? getLang() : "ru";
  const url = `help/index.html?lang=${lang}`;

  const helpLink = document.getElementById("help-link");
  if (helpLink) {
    helpLink.href = url;
    helpLink.click();
  } else {
    window.open(url, "_blank");
  }
}

function openAbout() {
  const dlg = document.getElementById("aboutDialog");
  if (dlg) dlg.showModal();
}

function openDownload() {
  const dlg = document.getElementById("downloadDialog");
  if (dlg) dlg.showModal();
}

// ============================================================
// ПРИМЕРЫ КОДА
// ============================================================
function openExamples() {
  const dlg = document.getElementById("examplesDialog");
  if (!dlg) {
    alert("Error: examples dialog not found in HTML.");
    return;
  }
  
  _renderExamplesList();
  
  const first = window.SCRIPTAR_EXAMPLES?.[0];
  if (first) {
    _showExample(first.id);
  }
  
  dlg.showModal();
}

function _renderExamplesList() {
  const list = document.getElementById("examplesList");
  if (!list) return;
  list.innerHTML = "";
  
  const lang = getLang();
  
  if (!window.SCRIPTAR_EXAMPLES || window.SCRIPTAR_EXAMPLES.length === 0) {
    list.innerHTML = `<div style="color:#888; padding:10px;">${lang === 'en' ? 'No examples' : 'Нет примеров'}</div>`;
    return;
  }
  
  for (const ex of window.SCRIPTAR_EXAMPLES) {
    const btn = document.createElement("button");
    btn.textContent = ex.title[lang] || ex.title.ru;
    btn.style.cssText = `
      display: block; width: 100%; text-align: left;
      background: transparent; border: 0; padding: 8px 12px;
      color: #ddd; cursor: pointer; border-radius: 4px;
      font-size: 13px; margin-bottom: 2px;
    `;
    btn.onmouseover = () => { if (btn.dataset.id !== _currentExampleId) btn.style.background = "#333"; };
    btn.onmouseout = () => { if (btn.dataset.id !== _currentExampleId) btn.style.background = "transparent"; };
    btn.onclick = () => _showExample(ex.id);
    btn.dataset.id = ex.id;
    list.appendChild(btn);
  }
}

let _currentExampleId = null;

function _showExample(id) {
  const content = document.getElementById("examplesContent");
  const lang = getLang();
  const ex = window.SCRIPTAR_EXAMPLES.find(e => e.id === id);
  if (!ex) return;
  
  _currentExampleId = id;
  
  document.querySelectorAll("#examplesList button").forEach(b => {
    const isActive = b.dataset.id === id;
    b.style.background = isActive ? "#0a84ff" : "transparent";
    b.style.color = isActive ? "#fff" : "#ddd";
  });
  
  const desc = ex.desc[lang] || ex.desc.ru;
  const code = ex.code;
  
  content.innerHTML = `
    <h3 style="margin-top: 0; color: #fff;">${ex.title[lang] || ex.title.ru}</h3>
    <p style="color: #bbb; line-height: 1.6; font-size: 14px;">${desc}</p>
    <div style="position: relative; margin-top: 16px;">
      <button id="copyCodeBtn" style="position: absolute; top: 8px; right: 8px; background: #444; color: #eee; border: 0; border-radius: 4px; padding: 6px 12px; font-size: 12px; cursor: pointer; z-index: 2;">📋 ${lang === 'en' ? 'Copy' : 'Копировать'}</button>
      <pre style="background: #151515; padding: 16px; padding-top: 40px; border-radius: 6px; overflow-x: auto; font-family: ui-monospace, Consolas, monospace; font-size: 13.5px; line-height: 1.5; color: #b5e8b5; margin: 0; white-space: pre;"><code>${_escapeHtml(code)}</code></pre>
    </div>
  `;
  
  setTimeout(() => {
    const btn = document.getElementById("copyCodeBtn");
    if (!btn) return;

    btn.onclick = async () => {
      const okText   = lang === 'en' ? '✅ Copied!'     : '✅ Скопировано!';
      const failText = lang === 'en' ? '❌ Copy failed' : '❌ Не удалось скопировать';
      const idleText = `📋 ${lang === 'en' ? 'Copy' : 'Копировать'}`;

      let ok = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(code);
          ok = true;
        } catch (e) {
          console.warn("clipboard.writeText failed:", e);
        }
      }

      if (!ok) {
        try {
          const ta = document.createElement("textarea");
          ta.value = code;
          ta.style.position = "fixed";
          ta.style.top = "-1000px";
          ta.style.left = "-1000px";
          ta.setAttribute("readonly", "");
          document.body.appendChild(ta);
          ta.select();
          ta.setSelectionRange(0, ta.value.length);
          ok = document.execCommand("copy");
          document.body.removeChild(ta);
        } catch (e) {
          console.warn("execCommand copy failed:", e);
        }
      }

      btn.textContent = ok ? okText : failText;
      setTimeout(() => { btn.textContent = idleText; }, 2000);

      if (!ok) {
        alert(lang === 'en'
          ? "Copy failed. Please select the code and press Ctrl+C."
          : "Не удалось скопировать. Выделите код и нажмите Ctrl+C.");
      }
    };
  }, 0);
}

function _escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}