// js/runtime-files.js — единый список файлов для сборки и экспорта.
//
// RUNTIME_FILES  — ядро: нужно И для daxytab-standalone.html (редактор),
//                  И для daxytab-result.html (плеер, экспорт).
// EDITOR_FILES   — только для редактора (daxytab-standalone.html).
// STYLE_FILES    — CSS.
//
// ВАЖНО (версия 16):
//   • Добавлен help/examples.js в RUNTIME_FILES, чтобы примеры
//     работали в собранном daxytab-standalone.html и в экспорте.
//
// ВАЖНО (версия 17):
//   • Добавлен js/funcs/random.js — генератор случайных чисел
//     (random / случ). Регистрируется в реестре, доступен
//     и в редакторе, и в экспортированном HTML.
//
// ВАЖНО (версия 18):
//   • Добавлен js/funcs/filterdate.js — фильтрация по диапазону дат
//     (filterdate / datefilter / фильтрдат). Доступен
//     и в редакторе, и в экспортированном HTML.

const RUNTIME_FILES = [
  // help (обязательно для работы справки и примеров)
  "help/help-index.js",
  "help/highlight.js",
  "help/examples.js",   // <--- ДОБАВЛЕНО (версия 16)

  // библиотеки и утилиты
  "js/i18n.js",
  "js/settings.js",
  "js/errors.js",
  "js/fs-handles.js",

  // funcs
  "js/funcs/registry.js",
  "js/funcs/_common.js",
  "js/funcs/random.js",        // <--- ДОБАВЛЕНО (версия 17)
  "js/funcs/size.js",
  "js/funcs/filterif.js",
  "js/funcs/filterdate.js",    // <--- ДОБАВЛЕНО (версия 18)
  "js/funcs/sort.js",
  "js/funcs/append.js",
  "js/funcs/deleteif.js",
  "js/funcs/delete.js",
  "js/funcs/find.js",
  "js/funcs/vlookup.js",
  "js/funcs/deduplicate.js",
  "js/funcs/counting.js",
  "js/funcs/conditional_agg.js",
  "js/funcs/statistical.js",
  "js/funcs/matrix_ops.js",
  "js/funcs/pivot.js",
  "js/funcs/groupby.js",
  "js/funcs/groupagg.js",
  "js/funcs/insert.js",
  "js/funcs/insertif.js",
  "js/funcs/copy.js",
  "js/funcs/move.js",
  "js/funcs/dates.js",
  "js/funcs/types.js",
  "js/funcs/strings.js",
  "js/funcs/debug.js",
  "js/funcs/window.js",
  "js/funcs/analytics.js",
  "js/funcs/join.js",
  "js/funcs/ui.js",
  "js/funcs/chart.js",
  "js/funcs/report.js",
  "js/funcs/excel.js",
  "js/funcs/csv.js",
  "js/funcs/txt.js",
  "js/funcs/sqlite.js",
  "js/funcs/parquet.js",
  "js/funcs/bigdata.js",
  "js/funcs/printshow.js",
  "js/funcs/form.js",

  // ядро
  "js/lexer.js",
  "js/ast.js",
  "js/parser.js",
  "js/matrix.js",
  "js/cm-mode-scriptar.js",
  "js/autocomplete.js",
  "js/interp.js",
];

// Только для standalone-редактора. В export-плеер НЕ встраиваются.
const EDITOR_FILES = [
  "js/runtime-files.js",
  "js/export.js",
  "js/app.js",
];

// CSS. build.js встраивает ВСЁ из STYLE_FILES в <head> daxytab-standalone.html.
// export.js встраивает в плеер ТОЛЬКО css/player.css (css/style.css пропускается),
// потому что css/style.css ломает обвязку плеера (body{height:100vh}, #output{flex}).
const STYLE_FILES = [
  "css/style.css",
  "css/player.css",
];

// Удобный агрегат для сборки standalone-редактора.
const ALL_EDITOR_BUNDLE = [...RUNTIME_FILES, ...EDITOR_FILES];