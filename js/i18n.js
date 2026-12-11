// i18n.js — двуязычный словарь интерфейса + применение

const I18N = {
  ru: {
    btn_run: "▶ Выполнить",
    btn_edit: "Правка ▾",
    btn_working_folder: "📁 Папка",
    btn_open: "📂 Открыть",
    btn_save: "💾 Сохранить",
    btn_clear: "Очистить консоль",
    btn_export: "⬇ Экспорт HTML",
    btn_examples: "📋 Примеры",
    btn_help: "📖 Справка",
    btn_manual: "📘 Коды для ИИ",
    btn_settings: "⚙ Настройки",
    btn_about: "ℹ О программе",
    btn_download: "Скачать язык",

    edit_undo: "↶ Отменить",
    edit_redo: "↷ Повторить",
    edit_find: "🔍 Найти",
    edit_replace: "🔁 Заменить",
    edit_goto: "➡ Перейти к строке",

    settings_title: "Настройки",
    settings_font_size: "Размер шрифта",
    settings_font_family: "Стиль шрифта",
    settings_language: "Язык интерфейса",
    settings_load_example: "Вставлять пример кода при загрузке",
    settings_save: "💾 Применить",
    settings_reset: "↺ Сбросить",
    settings_close: "✕ Закрыть",

    save_dialog_title: "Сохранить файл",
    save_dialog_name: "Имя файла",
    save_dialog_hint: "Расширение .wmdata будет добавлено, если его нет.",
    save_dialog_cancel: "Отмена",
    save_dialog_ok: "💾 Сохранить",

    format_dialog_title: "Сохранить в файл",
    format_dialog_format: "Формат",
    format_dialog_name: "Имя файла",
    format_dialog_hint: "Расширение подставится автоматически по формату.",
    format_dialog_cancel: "Отмена",
    format_dialog_ok: "💾 Сохранить",

    goto_prompt: "Перейти к строке:",

    func_help_title: "Справка по функциям",
    func_help_close: "✕ Закрыть",
    func_help_aliases: "Алиасы",

    // --- О ПРОГРАММЕ ---
    about_title: "WebMiniData",
    about_version: "Версия 1.0.0",
    about_desc_1: "Скриптовый язык для аналитики и автоматизации таблиц. Работает прямо в браузере.",
    about_desc_2: "Как это работает:",
    about_step_1: "Напишите код по обработке таблицы.",
    about_step_2: "Сохраните скрипт.",
    about_step_3: "Экспортируйте код в HTML (меню «Экспорт HTML»).",
    about_desc_3: "Теперь ваш код обрабатывает таблицу автономно. Язык упаковал в файл только те функции, которые вы использовали в коде.",

    about_vator_title: "⚡ Для больших файлов используйте программу <b>ArrayVator</b>",
    about_vator_desc: "Она способна обрабатывать более <b>одного миллиарда строк за несколько секунд</b>. ArrayVator использует тот же синтаксис, что и WebMiniData, но оптимизирована для работы с гигантскими объёмами данных.",
    about_vator_link: "🌐 Перейти на сайт ArrayVator →",
    about_links_title: "Полезные ссылки:",
    about_help_link: "📖 Открыть справку",
    about_examples_link: "📋 Посмотреть примеры кода",
    about_manual_link: "📘 Открыть мануал",

    about_close: "✕ Закрыть",

    // --- ЭКСПОРТ ---
    export_dialog_title: "Экспорт в HTML",
    export_dialog_desc: "Эта функция упакует весь ваш код и движок WebMiniData в один автономный файл <b>webminidata-result.html</b>. Вы сможете открыть его на любом компьютере — он будет работать без интернета и редактора.<br><br><i style='color: #f0c674;'>Обратите внимание: браузер может запросить разрешение на скачивание файла. Это нормально, так как вы запускаете код.</i>",
    export_dialog_cancel: "Отмена",
    export_dialog_ok: "💾 Скачать HTML",

    // --- СКАЧАТЬ ЯЗЫК ---
    download_title: "Скачать язык",
    download_desc: "Скачайте архив языка для работы непосредственно на компьютере или телефоне.",
    download_step_1: "Распакуйте архив.",
    download_step_2: "Запустите файл webminidata.html — это редактор кода.",
    download_hint: "После распаковки редактор работает без интернета — можно пользоваться на предприятии, где доступ в сеть ограничен.",
    download_cancel: "Отмена",
    download_ok: "Скачать язык",

    // --- ПРИМЕРЫ ---
    examples_title: "Примеры кода",
    examples_select: "Выберите пример слева",
    examples_copy: "Копировать",
    examples_copied: "Скопировано!",
    examples_no_examples: "Нет примеров",
  },
  
  en: {
    btn_run: "▶ Run",
    btn_edit: "Edit ▾",
    btn_working_folder: "📁 Folder",
    btn_open: "📂 Open",
    btn_save: "💾 Save",
    btn_clear: "Clear console",
    btn_export: "⬇ Export HTML",
    btn_examples: "📋 Examples",
    btn_help: "📖 Help",
    btn_manual: "📘 AI codes",
    btn_settings: "⚙ Settings",
    btn_about: "ℹ About",
    btn_download: "Download language",

    edit_undo: "↶ Undo",
    edit_redo: "↷ Redo",
    edit_find: "🔍 Find",
    edit_replace: "🔁 Replace",
    edit_goto: "➡ Go to line",

    settings_title: "Settings",
    settings_font_size: "Font size",
    settings_font_family: "Font family",
    settings_language: "Interface language",
    settings_load_example: "Insert example code on load",
    settings_save: "💾 Apply",
    settings_reset: "↺ Reset",
    settings_close: "✕ Close",

    save_dialog_title: "Save file",
    save_dialog_name: "File name",
    save_dialog_hint: ".wmdata extension will be added if missing.",
    save_dialog_cancel: "Cancel",
    save_dialog_ok: "💾 Save",

    format_dialog_title: "Save to file",
    format_dialog_format: "Format",
    format_dialog_name: "File name",
    format_dialog_hint: "Extension will be set automatically by format.",
    format_dialog_cancel: "Cancel",
    format_dialog_ok: "💾 Save",

    goto_prompt: "Go to line:",

    func_help_title: "Function reference",
    func_help_close: "✕ Close",
    func_help_aliases: "Aliases",

    // --- ABOUT ---
    about_title: "WebMiniData",
    about_version: "Version 1.0.0",
    about_desc_1: "Scripting language for table analytics and automation. Works right in the browser.",
    about_desc_2: "How it works:",
    about_step_1: "Write code to process a table.",
    about_step_2: "Save the script.",
    about_step_3: "Export the code to HTML (menu «Export HTML»).",
    about_desc_3: "Now your code processes the table autonomously. The language packed into the file only the functions you used in the code.",

    about_vator_title: "⚡ For large files, use <b>ArrayVator</b>",
    about_vator_desc: "It can process more than <b>one billion rows in seconds</b>. ArrayVator uses the same syntax as WebMiniData but is optimized for huge data volumes.",
    about_vator_link: "🌐 Go to ArrayVator →",
    about_links_title: "Useful links:",
    about_help_link: "📖 Open help",
    about_examples_link: "📋 View code examples",
    about_manual_link: "📘 Open manual",

    about_close: "✕ Close",

    // --- EXPORT ---
    export_dialog_title: "Export to HTML",
    export_dialog_desc: "This function packs your code and the WebMiniData engine into a single standalone file <b>webminidata-result.html</b>. You can open it on any computer — it will work without the internet or editor.<br><br><i style='color: #f0c674;'>Note: the browser may ask for permission to download the file. This is normal, as you are running code.</i>",
    export_dialog_cancel: "Cancel",
    export_dialog_ok: "💾 Download HTML",

    // --- DOWNLOAD ---
    download_title: "Download language",
    download_desc: "Download the language archive to work directly on your computer or phone.",
    download_step_1: "Unpack the archive.",
    download_step_2: "Run webminidata.html — this is the code editor.",
    download_hint: "After unpacking, the editor works offline — usable on restricted corporate networks.",
    download_cancel: "Cancel",
    download_ok: "Download language",

    // --- EXAMPLES ---
    examples_title: "Code examples",
    examples_select: "Select an example on the left",
    examples_copy: "Copy",
    examples_copied: "Copied!",
    examples_no_examples: "No examples",
  },
};

let _currentLang = "ru";

function getLang() { return _currentLang; }
function setLang(lang) { _currentLang = lang === "en" ? "en" : "ru"; }
function t(key) { return I18N[_currentLang]?.[key] ?? key; }

function applyI18n(root = document) {
  root.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    // Разрешаем html-теги внутри строки (например, <b> или <br>)
    el.innerHTML = t(key); 
  });
  root.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  root.querySelectorAll("[data-i18n-title]").forEach(el => {
    el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
  });
}