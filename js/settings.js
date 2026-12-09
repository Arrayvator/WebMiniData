// settings.js — localStorage + применение к редактору

const SETTINGS_KEY = "scriptar.settings";

const DEFAULT_SETTINGS = {
  fontSize: 14,
  fontFamily: "Consolas",
  language: "en",
  loadExample: true,
};

function loadSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS };
    const parsed = JSON.parse(raw);
    const s = { ...DEFAULT_SETTINGS, ...parsed };
    if (typeof s.loadExample !== "boolean") s.loadExample = true;
    return s;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

function saveSettings(s) {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {}
}

function applyFont(editor, s) {
  if (!editor) return;
  const cm = editor.getWrapperElement();
  cm.style.fontSize = s.fontSize + "px";
  cm.style.fontFamily = `${s.fontFamily}, ui-monospace, Consolas, monospace`;
}

function applyAll(editor, s) {
  applyFont(editor, s);
  setLang(s.language);
  applyI18n();
}
