// errors.js — двуязычные сообщения об ошибках ScriptAr
// Порядок: сначала английский, потом русский.

const SCRIPTAR_ERRORS = {
  UNEXPECTED_TOKEN: {
    ru: "Неожидаемый токен: {got}",
    en: "Unexpected token: {got}",
  },
  SYNTAX_ERROR: {
    ru: "Синтаксическая ошибка: {msg}",
    en: "Syntax error: {msg}",
  },

  // ============================================================
  // УСЛОВИЯ И ЦИКЛЫ
  // ============================================================
  IF_BAD_SYNTAX: {
    ru: "if: ожидалось { ... } после условия",
    en: "if: expected { ... } after condition",
  },
  ELSE_BAD_SYNTAX: {
    ru: "else: ожидалось { ... } или if",
    en: "else: expected { ... } or if",
  },
  WHILE_BAD_SYNTAX: {
    ru: "while: ожидалось { ... } после условия",
    en: "while: expected { ... } after condition",
  },
  FOR_BAD_SYNTAX: {
    ru: "for: ожидалось { ... } после заголовка",
    en: "for: expected { ... } after header",
  },
  FOR_MISSING_TO: {
    ru: "for: ожидалось 'to' в заголовке цикла",
    en: "for: expected 'to' in loop header",
  },
  FOR_BAD_END: {
    ru: "for: границы цикла должны быть целыми числами",
    en: "for: loop bounds must be integers",
  },
  FOR_BAD_STEP: {
    ru: "for: шаг не может быть 0 и должен вести к конечному значению",
    en: "for: step must not be 0 and must lead toward the end",
  },
  UNEXPECTED_EOF: {
    ru: "Неожиданный конец файла (не закрыта { ... })",
    en: "Unexpected end of file (unclosed { ... })",
  },
  BREAK_OUTSIDE_LOOP: {
    ru: "break можно использовать только внутри цикла",
    en: "break can only be used inside a loop",
  },

  UNCLOSED_COMMENT: {
    ru: "Незакрытый блочный комментарий /* ... */",
    en: "Unclosed block comment /* ... */",
  },
  EXPECTED_TOKEN: {
    ru: "Ожидался {expected}, получен {got}",
    en: "Expected {expected}, got {got}",
  },
  MATRIX_BAD_SHAPE: {
    ru: "Строки матрицы разной длины",
    en: "Matrix rows have different lengths",
  },
  MATRIX_EXPECTED_SEP: {
    ru: "Ожидалось , ; или ] в матрице",
    en: "Expected , ; or ] inside matrix",
  },
  VAR_NOT_DEFINED: {
    ru: "Переменная '{name}' не определена",
    en: "Variable '{name}' is not defined",
  },
  NOT_A_MATRIX: {
    ru: "'{name}' — не матрица",
    en: "'{name}' is not a matrix",
  },
  COLUMN_OUT_OF_RANGE: {
    ru: "Столбец {n} вне диапазона 1..{max}",
    en: "Column {n} is out of range 1..{max}",
  },
  COLUMN_NOT_FOUND: {
    ru: "Столбец \"{name}\" не найден. Заголовки: {headers}",
    en: "Column \"{name}\" not found. Headers: {headers}",
  },
  ROW_OUT_OF_RANGE: {
    ru: "Строка {n} вне диапазона 1..{max}",
    en: "Row {n} is out of range 1..{max}",
  },
  LAST_OUT_OF_RANGE_COL: {
    ru: "last {n} вне диапазона столбцов (всего {max})",
    en: "last {n} is out of range (columns total: {max})",
  },
  LAST_OUT_OF_RANGE_ROW: {
    ru: "last {n} вне диапазона (всего строк {max})",
    en: "last {n} is out of range (rows total: {max})",
  },
  RANGE_START_OUT_OF_RANGE: {
    ru: "Начало диапазона {n} вне 1..{max}",
    en: "Range start {n} is out of 1..{max}",
  },
  RANGE_END_OUT_OF_RANGE: {
    ru: "Конец диапазона {n} вне 1..{max}",
    en: "Range end {n} is out of 1..{max}",
  },

  INDEX_TWO_REQUIRED: {
    ru:
      "'{name}[...]' — теперь нужны ДВА индекса: строка и столбец.\n" +
      "\n" +
      "  Было:  {name}[2]        — больше не поддерживается\n" +
      "  Стало: {name}[:, 2]      — весь столбец 2 (без заголовка)\n" +
      "         {name}[:, \"Имя\"]  — столбец по имени\n" +
      "         {name}[all, 2]    — то же самое, явно\n" +
      "         {name}[2, :]      — вся строка 2\n" +
      "         {name}[2, 3]      — одна ячейка (строка 2, столбец 3)\n" +
      "         {name}[column 2]  — новый способ: весь столбец 2\n" +
      "         {name}[column \"Имя\"] — новый способ: столбец по имени\n" +
      "\n" +
      "  Если нужен весь столбец — пишите {name}[:, N] или {name}[column \"Имя\"].",
    en:
      "'{name}[...]' — two indices are now required: row and column.\n" +
      "\n" +
      "  Before: {name}[2]        — no longer supported\n" +
      "  Now:    {name}[:, 2]      — entire column 2 (no header)\n" +
      "          {name}[:, \"Name\"] — column by name\n" +
      "          {name}[all, 2]    — same, explicit\n" +
      "          {name}[2, :]      — entire row 2\n" +
      "          {name}[2, 3]      — single cell (row 2, column 3)\n" +
      "          {name}[column 2]  — new way: entire column 2\n" +
      "          {name}[column \"Name\"] — new way: column by name\n" +
      "\n" +
      "  If you need the whole column — write {name}[:, N] or {name}[column \"Name\"].",
  },

  // ============================================================
  // УМНЫЕ ОШИБКИ: срезы и неприсвоенный результат
  // ============================================================
  AMBIGUOUS_SLICE: {
    ru:
      "Неоднозначный срез: {name}[{indexText}].\n" +
      "\n" +
      "  Таблица в WebMiniData всегда двумерная — одиночный индекс не говорит,\n" +
      "  строка это или столбец. Укажи явно.\n" +
      "\n" +
      "  Правильные формы срезов:\n" +
      "    {name}[:, {indexText}]           — весь столбец {indexText}\n" +
      "    {name}[{indexText}, :]           — вся строка {indexText}\n" +
      "    {name}[2:end, {indexText}]       — строки со 2-й до конца, столбец {indexText}\n" +
      "    {name}[1:5, 2:3]                 — блок: строки 1..5, столбцы 2..3\n" +
      "    {name}[:, \"Название\"]           — весь столбец по имени\n" +
      "    {name}[2:end, \"Название\"]       — строки 2..end, столбец по имени\n" +
      "    {name}[column \"Название\"]       — короткая запись для {name}[:, \"Название\"]\n" +
      "\n" +
      "  Примеры для filterif:\n" +
      "    m = filterif({name}[:, {indexText}] > 5)\n" +
      "    m = filterif({name}[2:end, {indexText}] > 5)\n" +
      "    m = filterif({name}[:, \"Название столбца\"] > 5)\n" +
      "    m = filterif({name}[column \"Название\"] > 5)",
    en:
      "Ambiguous slice: {name}[{indexText}].\n" +
      "\n" +
      "  A table in WebMiniData is always 2D — a single index does not say\n" +
      "  whether it is a row or a column. Be explicit.\n" +
      "\n" +
      "  Valid slice forms:\n" +
      "    {name}[:, {indexText}]           — whole column {indexText}\n" +
      "    {name}[{indexText}, :]           — whole row {indexText}\n" +
      "    {name}[2:end, {indexText}]       — rows from 2 to end, column {indexText}\n" +
      "    {name}[1:5, 2:3]                 — block: rows 1..5, columns 2..3\n" +
      "    {name}[:, \"Name\"]               — whole column by name\n" +
      "    {name}[2:end, \"Name\"]           — rows 2..end, column by name\n" +
      "    {name}[column \"Name\"]           — shorthand for {name}[:, \"Name\"]\n" +
      "\n" +
      "  Examples for filterif:\n" +
      "    m = filterif({name}[:, {indexText}] > 5)\n" +
      "    m = filterif({name}[2:end, {indexText}] > 5)\n" +
      "    m = filterif({name}[:, \"Column name\"] > 5)\n" +
      "    m = filterif({name}[column \"Name\"] > 5)",
  },

  RESULT_NOT_ASSIGNED: {
    ru:
      "Результат {name}() не сохранён.\n" +
      "\n" +
      "  Функция {name}() возвращает НОВУЮ матрицу и не меняет исходную.\n" +
      "  Без присваивания результат просто теряется.\n" +
      "\n" +
      "  Правильно:\n" +
      "    m = {name}(...)\n" +
      "\n" +
      "  Если нужно изменить m на месте — используй мутирующие функции\n" +
      "  (delete, deleteif, insertif, move) — они меняют матрицу\n" +
      "  без присваивания.",
    en:
      "Result of {name}() is not saved.\n" +
      "\n" +
      "  Function {name}() returns a NEW matrix and does not modify the source.\n" +
      "  Without assignment the result is simply lost.\n" +
      "\n" +
      "  Correct:\n" +
      "    m = {name}(...)\n" +
      "\n" +
      "  If you need to modify m in place — use mutating functions\n" +
      "  (delete, deleteif, insertif, move) — they modify the matrix\n" +
      "  without assignment.",
  },

  UNKNOWN_FUNCTION: {
    ru: "Неизвестная функция: {name}",
    en: "Unknown function: {name}",
  },
  ASSIGN_NEEDS_TWO_INDICES: {
    ru: "m[...] = ... требует ДВА индекса: m[строка, столбец] = ...",
    en: "m[...] = ... requires TWO indices: m[row, column] = ...",
  },
  GROW_COL_NEEDS_ALL_ROWS: {
    ru: "m[..., end+{n}] = ... требует \":\" (все строки) слева",
    en: "m[..., end+{n}] = ... requires \":\" (all rows) on the left",
  },
  GROW_ROW_NEEDS_ALL_COLS: {
    ru: "m[end+{n}, ...] = ... требует \":\" (все столбцы) справа",
    en: "m[end+{n}, ...] = ... requires \":\" (all columns) on the right",
  },
  ASSIGN_MATRIX_TO_COL: {
    ru: "Присваивание матрицы в столбец пока не поддерживается",
    en: "Assigning a matrix to a column is not supported yet",
  },
  ASSIGN_MATRIX_TO_ROW: {
    ru: "Присваивание матрицы в строку пока не поддерживается",
    en: "Assigning a matrix to a row is not supported yet",
  },
  ASSIGN_MATRIX_TO_BLOCK: {
    ru: "Присваивание матрицы в блок пока не поддерживается",
    en: "Assigning a matrix to a block is not supported yet",
  },
  ASSIGN_ALL_ALL_MATRIX: {
    ru: "m[:, :] = матрица пока не поддерживается",
    en: "m[:, :] = matrix is not supported yet",
  },
  ASSIGN_COL_LEN_MISMATCH: {
    ru: "Столбец: длина {got}, ожидалось {want}",
    en: "Column: length {got}, expected {want}",
  },
  ASSIGN_ROW_LEN_MISMATCH: {
    ru: "Строка: длина {got}, ожидалось {want}",
    en: "Row: length {got}, expected {want}",
  },
  ASSIGN_ROW_INDEX_MUST_BE_NUMBER: {
    ru: "m[i, :] = ... : i должен быть одним числом",
    en: "m[i, :] = ... : i must be a single number",
  },
  ASSIGN_UNSUPPORTED: {
    ru: "Присваивание: неподдерживаемая комбинация индексов",
    en: "Assignment: unsupported combination of indices",
  },
  MATRIX_SHAPE_MISMATCH: {
    ru: "Матрицы разного размера: {a} и {b}.",
    en: "Matrix size mismatch: {a} and {b}.",
  },

  // ============================================================
  // CASE
  // ============================================================
  CASE_BAD_SYNTAX: {
    ru: "case: неверный синтаксис ветки (ожидалось when|then ОП значение then результат)",
    en: "case: bad branch syntax (expected when|then OP value then result)",
  },
  CASE_BAD_ELSE: {
    ru: "case: else должен быть последним и только один раз",
    en: "case: else must be last and appear only once",
  },
  CASE_NO_WHEN: {
    ru: "case: нужна хотя бы одна ветка when/then",
    en: "case: at least one when/then branch is required",
  },

  // ============================================================
  // FILTERIF / SORT
  // ============================================================
  FILTERIF_ONE_CONDITION: {
    ru: "filterif: нужно ровно одно условие (и все индексы — от одной матрицы)",
    en: "filterif: exactly one condition is required (and all indices must belong to the same matrix)",
  },
  FILTERIF_ONLY_EQUALS: {
    ru: "filterif: пока поддерживается только форма ==",
    en: "filterif: only the == form is supported yet",
  },
  FILTERIF_LEFT_MUST_BE_COLUMN: {
    ru: "filterif: слева должен быть срез столбца m[...]",
    en: "filterif: the left side must be a column slice m[...]",
  },
  FILTERIF_ONE_COLUMN: {
    ru: "filterif: срез должен указывать на ОДИН столбец",
    en: "filterif: the slice must point to a SINGLE column",
  },
  FILTERIF_FUNCTION_IN_CONDITION: {
    ru: "filterif: в условии используется функция {name}().\n" +
        "\n" +
        "  filterif работает только с готовым столбцом.\n" +
        "  Он не умеет фильтровать по результату функции.\n" +
        "\n" +
        "  Решение: сначала добавьте столбец через addcolumn,\n" +
        "  потом фильтруйте по нему:\n" +
        "\n" +
        "    m2 = addcolumn(m, \"Год\", year(m[:, 2]))\n" +
        "    r = filterif(m2[:, 4] == 2025)",
    en: "filterif: function {name}() in condition is not allowed.\n" +
        "\n" +
        "  filterif works only with a ready column.\n" +
        "  It cannot filter by a function result.\n" +
        "\n" +
        "  Solution: first add a column via addcolumn,\n" +
        "  then filter by it:\n" +
        "\n" +
        "    m2 = addcolumn(m, \"Year\", year(m[:, 2]))\n" +
        "    r = filterif(m2[:, 4] == 2025)",
  },
  SORT_TWO_ARGS: {
    ru: "sort: нужно 2 аргумента: sort(m[столбец], AZ|ZA)",
    en: "sort: 2 arguments required: sort(m[column], AZ|ZA)",
  },
  SORT_FIRST_MUST_BE_COLUMN: {
    ru: "sort: первым аргументом должен быть срез столбца m[...]",
    en: "sort: the first argument must be a column slice m[...]",
  },
  SORT_BAD_DIRECTION: {
    ru: "sort: направление должно быть AZ или ZA, получено \"{dir}\"",
    en: "sort: direction must be AZ or ZA, got \"{dir}\"",
  },
  SORT_ONE_COLUMN: {
    ru: "sort: срез должен указывать на ОДИН столбец",
    en: "sort: the slice must point to a SINGLE column",
  },
  LENROW_MATRIX: {
    ru: "lenrow: ожидалась матрица",
    en: "lenrow: matrix expected",
  },
  LENCOL_MATRIX: {
    ru: "lencol: ожидалась матрица",
    en: "lencol: matrix expected",
  },

  // ============================================================
  // DELETEIF / DELETE
  // ============================================================
  DELETEIF_FUNCTION_IN_CONDITION: {
    ru: "deleteif: в условии используется функция {name}().\n" +
        "\n" +
        "  deleteif работает только с готовым столбцом.\n" +
        "  Сначала добавьте столбец через addcolumn,\n" +
        "  потом удаляйте по нему.",
    en: "deleteif: function {name}() in condition is not allowed.\n" +
        "\n" +
        "  deleteif works only with a ready column.\n" +
        "  First add a column via addcolumn,\n" +
        "  then delete by it.",
  },
  DELETE_BAD_SYNTAX: {
    ru: "delete: ожидается m[N, :] (строки) или m[:, N] (столбцы)",
    en: "delete: expected m[N, :] (rows) or m[:, N] (columns)",
  },

  // ============================================================
  // INSERT / INSERTIF
  // ============================================================
  INSERT_BAD_INDEX: {
    ru: "insert: ожидается m[N, :] для строки или m[:, N] для столбца",
    en: "insert: expected m[N, :] for a row or m[:, N] for a column",
  },
  INSERT_MISSING_DIRECTION: {
    ru: "insert: укажите направление before или after",
    en: "insert: specify direction before or after",
  },
  INSERTIF_MISSING_DIRECTION: {
    ru: "insertif: укажите направление before or after",
    en: "insertif: specify direction before or after",
  },

  // ============================================================
  // COPY / MOVE
  // ============================================================
  COPY_BAD_SOURCE: {
    ru: "copy: первый аргумент — срез m[N, :] или m[:, N]",
    en: "copy: first argument must be a slice m[N, :] or m[:, N]",
  },
  COPY_BAD_TARGET: {
    ru: "copy: второй аргумент — срез m[N, :] или m[:, N]",
    en: "copy: second argument must be a slice m[N, :] or m[:, N]",
  },
  COPY_BAD_SYNTAX: {
    ru: "copy: третьим аргументом должно быть before или after",
    en: "copy: third argument must be before or after",
  },
  COPY_TYPE_MISMATCH: {
    ru: "copy: источник и цель должны быть одного типа (оба строки или оба столбцы)",
    en: "copy: source and target must be of the same type (both rows or both columns)",
  },
  COPY_TARGET_IS_RANGE: {
    ru: "copy: цель не может быть диапазоном — укажите одну строку или один столбец",
    en: "copy: target must not be a range — specify a single row or a single column",
  },
  COPY_TARGET_INSIDE_SOURCE: {
    ru: "copy: цель находится внутри источника",
    en: "copy: target is inside source",
  },
  MOVE_BAD_SYNTAX: {
    ru: "move: нужно три аргумента — m[src], m[tgt], before|after",
    en: "move: three arguments required — m[src], m[tgt], before|after",
  },

  // ============================================================
  // VLOOKUP
  // ============================================================
  VLOOKUP_BAD_SEARCH_SLICE: {
    ru: "vlookup: 2-й аргумент — срез столбца поиска m[:, N]",
    en: "vlookup: 2nd argument must be a search column slice m[:, N]",
  },
  VLOOKUP_BAD_RETURN_SLICE: {
    ru: "vlookup: 3-й аргумент — срез столбца возврата m[:, N]",
    en: "vlookup: 3rd argument must be a return column slice m[:, N]",
  },
  VLOOKUP_DIFFERENT_TABLES: {
    ru: "vlookup: ключи ('{where}') и возврат ('{ret}') должны быть из ОДНОЙ таблицы-справочника",
    en: "vlookup: keys ('{where}') and return ('{ret}') must come from the SAME lookup table",
  },

  // ============================================================
  // APPEND / ADDROWS
  // ============================================================
  APPEND_BAD_ROW: {
    ru: "append: вторым аргументом должна быть строка (массив, матрица 1×N или скаляр)",
    en: "append: the second argument must be a row (array, 1×N matrix, or scalar)",
  },
  APPEND_ROW_MUST_BE_ONE: {
    ru: "append: матрица должна содержать ровно одну строку",
    en: "append: the matrix must contain exactly one row",
  },
  ADDROWS_BAD_COUNT: {
    ru: "addrows: количество строк должно быть целым числом ≥ 0",
    en: "addrows: row count must be an integer ≥ 0",
  },
  ADDROWS_NOT_MATRIX: {
    ru: "addrows: ожидалась матрица",
    en: "addrows: matrix expected",
  },

  // ============================================================
  // OPEN / SAVE (общие)
  // ============================================================
  OPEN_BAD_PATH: {
    ru: "open: путь к файлу должен быть непустой строкой",
    en: "open: file path must be a non-empty string",
  },
  OPEN_BAD_FORMAT: {
    ru: "open: неподдерживаемый формат файла \"{path}\"",
    en: "open: unsupported file format \"{path}\"",
  },
  OPEN_NOT_FOUND: {
    ru: "Файл не найден: \"{path}\"\n\n" +
        "  Если вы открыли index.html двойным кликом (file://), браузер блокирует чтение файлов.\n" +
        "  Используйте диалоговое окно:\n\n" +
        "    m = openexcel()\n" +
        "    m = opencsv()\n" +
        "    m = opentxt()\n\n" +
        "  Или запустите локальный сервер и откройте страницу через http://localhost.",
    en: "File not found: \"{path}\"\n\n" +
        "  If you opened index.html by double-clicking (file://), the browser blocks reading files.\n" +
        "  Use a dialog:\n\n" +
        "    m = openexcel()\n" +
        "    m = opencsv()\n" +
        "    m = opentxt()\n\n" +
        "  Or start a local server and open the page via http://localhost.",
  },
  OPEN_FETCH_FAILED: {
    ru: "Не удалось загрузить файл: \"{path}\"\n\n" +
        "  Скорее всего, вы открыли index.html как локальный файл (file://).\n" +
        "  Браузер запрещает читать файлы по пути без сервера.\n\n" +
        "  РЕШЕНИЕ 1 (Рекомендуется): использовать open...()\n" +
        "    m = openexcel()\n" +
        "    m = opencsv()\n" +
        "    m = opentxt()\n\n" +
        "  РЕШЕНИЕ 2: запустить локальный сервер:\n" +
        "    python -m http.server 8000\n" +
        "    и открыть http://localhost:8000/index.html",
    en: "Failed to load file: \"{path}\"\n\n" +
        "  Most likely, you opened index.html as a local file (file://).\n" +
        "  The browser blocks reading files by path without a server.\n\n" +
        "  SOLUTION 1 (Recommended): use open...()\n" +
        "    m = openexcel()\n" +
        "    m = opencsv()\n" +
        "    m = opentxt()\n\n" +
        "  SOLUTION 2: start a local server:\n" +
        "    python -m http.server 8000\n" +
        "    and open http://localhost:8000/index.html",
  },
  OPEN_EMPTY: {
    ru: "Файл пуст или не содержит данных",
    en: "File is empty or has no data",
  },
  OPEN_CANCELLED: {
    ru: "Выбор файла отменён",
    en: "File selection was cancelled",
  },
  SAVE_BAD_PATH: {
    ru: "save: путь к файлу должен быть непустой строкой",
    en: "save: file path must be a non-empty string",
  },
  SAVE_BAD_FORMAT: {
    ru: "save: неподдерживаемый формат файла \"{path}\"",
    en: "save: unsupported file format \"{path}\"",
  },
  SAVE_CANCELLED: {
    ru: "Сохранение отменено",
    en: "Saving was cancelled",
  },

  // ============================================================
  // OPENEXCELBOOK / SAVEEXCELBOOK
  // ============================================================
  OPENEXCELBOOK_BAD_ARG: {
    ru: "openexcelbook: функция не принимает аргументов.\n\n" +
        "  Использование:\n" +
        "    info = openexcelbook()\n\n" +
        "  После вызова создаются переменные sheet_1, sheet_2, …\n" +
        "  (по одной на каждый лист книги).",
    en: "openexcelbook: function takes no arguments.\n\n" +
        "  Usage:\n" +
        "    info = openexcelbook()\n\n" +
        "  After the call, variables sheet_1, sheet_2, … are created\n" +
        "  (one per sheet of the workbook).",
  },
  SAVE_EXCELBOOK_NEED_MATRIX: {
    ru: "saveexcelbook: не указана ни одна матрица.\n\n" +
        "  Пример:\n" +
        "    saveexcelbook(m1)\n" +
        "    saveexcelbook(m1, m2)\n" +
        "    saveexcelbook(m1, \"Лист1\", m2, \"Лист2\")",
    en: "saveexcelbook: no matrix specified.\n\n" +
        "  Example:\n" +
        "    saveexcelbook(m1)\n" +
        "    saveexcelbook(m1, m2)\n" +
        "    saveexcelbook(m1, \"Sheet1\", m2, \"Sheet2\")",
  },
  SAVE_EXCELBOOK_BAD_ARG: {
    ru: "saveexcelbook: ожидалась матрица или строка, получено: {got}.\n\n" +
        "  Пример:\n" +
        "    saveexcelbook(m1, m2)\n" +
        "    saveexcelbook(m1, \"Лист1\", m2, \"Лист2\")",
    en: "saveexcelbook: expected a matrix or string, got: {got}.\n\n" +
        "  Example:\n" +
        "    saveexcelbook(m1, m2)\n" +
        "    saveexcelbook(m1, \"Sheet1\", m2, \"Sheet2\")",
  },

  // ============================================================
  // EXCEL (внутренние для openexcel)
  // ============================================================
  EXCEL_SHEET_NOT_FOUND: {
    ru: "Excel: лист \"{name}\" не найден. Доступны: {sheets}",
    en: "Excel: sheet \"{name}\" not found. Available: {sheets}",
  },
  EXCEL_SHEET_OUT_OF_RANGE: {
    ru: "Excel: лист с номером {n} не найден. Всего листов: {max}",
    en: "Excel: sheet number {n} not found. Total sheets: {max}",
  },
  EXCEL_BAD_SHEET: {
    ru: "Excel: неверный параметр листа: {got}",
    en: "Excel: bad sheet parameter: {got}",
  },

  // ============================================================
  // SQLITE
  // ============================================================
  SQLITE_BAD_TABLE: {
    ru: "SQLite: имя таблицы должно быть непустой строкой",
    en: "SQLite: table name must be a non-empty string",
  },
  SQLITE_BAD_QUERY: {
    ru: "SQLite: SQL-запрос должен быть непустой строкой",
    en: "SQLite: SQL query must be a non-empty string",
  },
  SQLITE_QUERY_FAILED: {
    ru: "SQLite: ошибка запроса: {msg}",
    en: "SQLite: query error: {msg}",
  },
  SQLITE_LOAD_FAILED: {
    ru: "SQLite: не удалось загрузить sql.js. Проверьте интернет или откройте index.html через сервер (http://localhost).",
    en: "SQLite: failed to load sql.js. Check internet or serve index.html via a server (http://localhost).",
  },
  SQLITE_EMPTY_MATRIX: {
    ru: "SQLite: нельзя сохранить пустую матрицу",
    en: "SQLite: cannot save an empty matrix",
  },

  // ============================================================
  // ЛИМИТ ФАЙЛА / BIGDATA
  // ============================================================
  FILE_TOO_LARGE: {
    ru: "Файл \"{path}\" слишком большой ({size} МБ).\n" +
        "\n" +
        "  Эта (браузерная) версия работает только с файлами до {max} МБ,\n" +
        "  потому что всё хранится в оперативной памяти.\n" +
        "\n" +
        "  Для больших файлов используйте десктопную версию ArrayVator\n" +
        "  (поддерживает DuckDB и файлы любого размера).",
    en: "File \"{path}\" is too large ({size} MB).\n" +
        "\n" +
        "  This (browser) version works only with files up to {max} MB,\n" +
        "  because everything is stored in RAM.\n" +
        "\n" +
        "  For large files use the desktop ArrayVator\n" +
        "  (supports DuckDB and files of any size).",
  },
  BIGDATA_NOT_SUPPORTED: {
    ru: "BigData (DuckDB) не поддерживается в браузерной версии.\n" +
        "\n" +
        "  Используйте десктопную версию ArrayVator для работы\n" +
        "  с большими файлами через DuckDB.",
    en: "BigData (DuckDB) is not supported in the browser version.\n" +
        "\n" +
        "  Use the desktop ArrayVator for working with large files via DuckDB.",
  },

  CSV_TOO_LARGE: {
    ru: "Файл \"{path}\" слишком большой: {got} МБ (лимит {max} МБ)",
    en: "File \"{path}\" is too large: {got} MB (limit {max} MB)",
  },
  MATRIX_TOO_LARGE: {
    ru: "Матрица слишком большая: {rows} строк × {cols} столбцов",
    en: "Matrix is too large: {rows} rows × {cols} columns",
  },
  FORMAT_TRUNCATED: {
    ru: "Показаны первые {shown} из {total} строк",
    en: "Showing first {shown} of {total} rows",
  },

  // ============================================================
  // EXPORT
  // ============================================================
  EXPORT_EMPTY: {
    ru: "Экспорт: в редакторе нет кода",
    en: "Export: no code in editor",
  },
  EXPORT_FETCH_FAILED: {
    ru: "Экспорт: не удалось прочитать файл \"{path}\". Откройте index.html через сервер (http://localhost), а не по file://",
    en: "Export: failed to read \"{path}\". Open index.html via server (http://localhost), not file://",
  },
  EXPORT_NO_BUILD: {
    ru: "Экспорт недоступен: index.html не собран. Откройте build/build.html в браузере и нажмите «Собрать» (это делает разработчик один раз).",
    en: "Export unavailable: index.html was not built. Open build/build.html in a browser and click \"Build\" (developer does this once).",
  },

  // ============================================================
  // COUNTING
  // ============================================================
  COUNT_NEED_ARG: {
    ru: "count: нужен срез m[:, \"X\"] или матрица m",
    en: "count: a slice m[:, \"X\"] or a matrix m is required",
  },
  COUNT_BAD_SLICE: {
    ru: "count: первый аргумент — срез m[:, \"X\"]",
    en: "count: first argument must be a slice m[:, \"X\"]",
  },
  COUNTIF_ONE_CONDITION: {
    ru: "countif: нужно ровно одно условие",
    en: "countif: exactly one condition is required",
  },
  COUNTUNIQUEIF_TWO_ARGS: {
    ru: "countuniqueif: нужно 2 аргумента — условие и срез",
    en: "countuniqueif: 2 arguments required — condition and slice",
  },
  COUNTUNIQUEIF_BAD_VALUE: {
    ru: "countuniqueif: второй аргумент — срез m[:, \"X\"]",
    en: "countuniqueif: second argument must be a slice m[:, \"X\"]",
  },
  COUNTUNIQUEIF_DIFFERENT_TABLES: {
    ru: "countuniqueif: условие ('{cond}') и значения ('{val}') — из РАЗНЫХ таблиц",
    en: "countuniqueif: condition ('{cond}') and values ('{val}') are from DIFFERENT tables",
  },

  // ============================================================
  // CONDITIONAL AGG
  // ============================================================
  CONDAGG_BAD_SYNTAX: {
    ru: "{name}: неверный синтаксис. Ожидается {name}(условие, срез) или {name}(by m[:, \"X\"], срез)",
    en: "{name}: bad syntax. Expected {name}(condition, slice) or {name}(by m[:, \"X\"], slice)",
  },
  CONDAGG_VALUE_NOT_SLICE: {
    ru: "{name}: второй аргумент — срез m[:, \"X\"]",
    en: "{name}: second argument must be a slice m[:, \"X\"]",
  },
  CONDAGG_BAD_CONDITION: {
    ru: "{name}: первый аргумент — условие или by m[:, \"X\"]",
    en: "{name}: first argument must be a condition or by m[:, \"X\"]",
  },
  CONDAGG_BY_NOT_SLICE: {
    ru: "{name}: by требует срез m[:, \"X\"]",
    en: "{name}: by requires a slice m[:, \"X\"]",
  },
  CONDAGG_DIFFERENT_TABLES: {
    ru: "{name}: условие ('{cond}') и значения ('{val}') — из РАЗНЫХ таблиц",
    en: "{name}: condition ('{cond}') and values ('{val}') are from DIFFERENT tables",
  },

  // ============================================================
  // SUMPRODUCT
  // ============================================================
  SUMPRODUCT_BAD_SYNTAX: {
    ru: "sumproduct: нужно минимум два среза",
    en: "sumproduct: at least two slices required",
  },
  SUMPRODUCT_BAD_ARG: {
    ru: "sumproduct: аргументы — срезы m[:, \"X\"]",
    en: "sumproduct: arguments must be slices m[:, \"X\"]",
  },
  SUMPRODUCT_DIFFERENT_TABLES: {
    ru: "sumproduct: все срезы должны быть из одной таблицы ('{expected}'), получен '{got}'",
    en: "sumproduct: all slices must be from the same table ('{expected}'), got '{got}'",
  },

  // ============================================================
  // MATRIX_OPS
  // ============================================================
  TRANSPOSE_ONE_ARG: {
    ru: "transpose: нужен 1 аргумент — матрица",
    en: "transpose: 1 argument required — matrix",
  },
  TRANSPOSE_NOT_MATRIX: {
    ru: "transpose: ожидалась матрица",
    en: "transpose: matrix expected",
  },
  FILLDOWN_BAD_SYNTAX: {
    ru: "filldown: нужно 1 или 2 аргумента — срез и (опционально) маркер пустоты",
    en: "filldown: 1 or 2 arguments required — slice and (optional) empty marker",
  },
  FILLDOWN_BAD_SLICE: {
    ru: "filldown: первый аргумент — срез m[:, \"X\"]",
    en: "filldown: first argument must be a slice m[:, \"X\"]",
  },
  ADDCOLUMN_BAD_SYNTAX: {
    ru: "addcolumn: неверные аргументы.\n" +
        "  Допустимо:\n" +
        "    addcolumn(m, \"Имя\", expr)\n" +
        "    addcolumn(m, \"Имя\")\n" +
        "    addcolumn(m, N)\n" +
        "    addcolumn(m, N, fill)",
    en: "addcolumn: bad arguments.\n" +
        "  Allowed:\n" +
        "    addcolumn(m, \"Name\", expr)\n" +
        "    addcolumn(m, \"Name\")\n" +
        "    addcolumn(m, N)\n" +
        "    addcolumn(m, N, fill)",
  },
  ADDCOLUMN_BAD_N: {
    ru: "addcolumn: N не может быть отрицательным",
    en: "addcolumn: N must not be negative",
  },
  ADDCOLUMN_BAD_FILL: {
    ru: "addcolumn: fill должен быть скаляром",
    en: "addcolumn: fill must be a scalar",
  },
  ADDROWS_BAD_SYNTAX: {
    ru: "addrows: нужно 2 или 3 аргумента — матрица, N [, fill]",
    en: "addrows: 2 or 3 arguments required — matrix, N [, fill]",
  },
  ADDROWS_BAD_FILL: {
    ru: "addrows: fill должен быть скаляром",
    en: "addrows: fill must be a scalar",
  },

  // ============================================================
  // PIVOT / UNPIVOT
  // ============================================================
  PIVOT_BAD_SYNTAX: {
    ru: "pivot: неверный синтаксис.\n" +
        "  Допустимо:\n" +
        "    pivot(key1, values, agg)\n" +
        "    pivot(key1, key2, values, agg)",
    en: "pivot: bad syntax.\n" +
        "  Allowed:\n" +
        "    pivot(key1, values, agg)\n" +
        "    pivot(key1, key2, values, agg)",
  },
  PIVOT_BAD_KEY1: {
    ru: "pivot: key1 — срез m[:, \"X\"]",
    en: "pivot: key1 must be a slice m[:, \"X\"]",
  },
  PIVOT_BAD_KEY2: {
    ru: "pivot: key2 — срез m[:, \"X\"]",
    en: "pivot: key2 must be a slice m[:, \"X\"]",
  },
  PIVOT_BAD_VALUES: {
    ru: "pivot: values — срез m[:, \"X\"]",
    en: "pivot: values must be a slice m[:, \"X\"]",
  },
  PIVOT_BAD_AGG: {
    ru: "pivot: неверный агрегат '{name}'.\n" +
        "  Допустимо: sum, avg, count, min, max, median, std, first, last",
    en: "pivot: invalid aggregate '{name}'.\n" +
        "  Allowed: sum, avg, count, min, max, median, std, first, last",
  },
  UNPIVOT_BAD_SYNTAX: {
    ru: "unpivot: нужно минимум 2 аргумента — срез данных и by",
    en: "unpivot: at least 2 arguments — data slice and by",
  },
  UNPIVOT_BAD_DATA_SLICE: {
    ru: "unpivot: первый аргумент — срез m[:, ...]",
    en: "unpivot: first argument must be a slice m[:, ...]",
  },
  UNPIVOT_BAD_BY_SLICE: {
    ru: "unpivot: by — срез m[:, \"X\"]",
    en: "unpivot: by must be a slice m[:, \"X\"]",
  },
  UNPIVOT_NEED_BY: {
    ru: "unpivot: нужен by m[:, \"X\"]",
    en: "unpivot: by m[:, \"X\"] is required",
  },
  UNPIVOT_DIFFERENT_TABLES: {
    ru: "unpivot: данные ('{data}') и by ('{by}') — из РАЗНЫХ таблиц",
    en: "unpivot: data ('{data}') and by ('{by}') are from DIFFERENT tables",
  },
  UNPIVOT_COLUMN_OVERLAP: {
    ru: "unpivot: столбец '{col}' попал и в данные, и в by",
    en: "unpivot: column '{col}' is in both data and by",
  },

  // ============================================================
  // GROUPBY / GROUPAGG
  // ============================================================
  GROUPBY_BAD_SYNTAX: {
    ru: "groupby: неверный синтаксис",
    en: "groupby: bad syntax",
  },
  GROUPBY_NEED_BY: {
    ru: "groupby: нужен by m[:, \"X\"]",
    en: "groupby: by m[:, \"X\"] is required",
  },
  GROUPBY_NEED_AGG: {
    ru: "groupby: нужен agg sum(...), avg(...), ...",
    en: "groupby: agg sum(...), avg(...), ... is required",
  },
  GROUPBY_BAD_AGG: {
    ru: "groupby: неверный агрегат '{name}'",
    en: "groupby: invalid aggregate '{name}'",
  },
  GROUPBY_BAD_KEY_SLICE: {
    ru: "groupby: ключ — срез m[:, \"X\"]",
    en: "groupby: key must be a slice m[:, \"X\"]",
  },
  GROUPBY_BAD_VALUE_SLICE: {
    ru: "groupby: значение — срез m[:, \"X\"]",
    en: "groupby: value must be a slice m[:, \"X\"]",
  },
  GROUPBY_BAD_HAVING: {
    ru: "groupby: having — сравнение агрегата с числом",
    en: "groupby: having must compare an aggregate with a number",
  },
  GROUPBY_DIFFERENT_TABLES: {
    ru: "groupby: все срезы должны быть из ОДНОЙ таблицы",
    en: "groupby: all slices must be from the SAME table",
  },
  GROUPAGG_BAD_SYNTAX: {
    ru: "groupagg: нужно минимум 3 аргумента",
    en: "groupagg: at least 3 arguments required",
  },
  GROUPAGG_BAD_KEY_SLICE: {
    ru: "groupagg: key — срез m[:, \"X\"]",
    en: "groupagg: key must be a slice m[:, \"X\"]",
  },
  GROUPAGG_BAD_VALUE_SLICE: {
    ru: "groupagg: value — срез m[:, \"X\"]",
    en: "groupagg: value must be a slice m[:, \"X\"]",
  },
  GROUPAGG_BAD_AGG: {
    ru: "groupagg: неверный агрегат '{name}'",
    en: "groupagg: invalid aggregate '{name}'",
  },
  GROUPAGG_BAD_MODE: {
    ru: "groupagg: режим '{mode}' — допустимо fill или exact",
    en: "groupagg: mode '{mode}' — allowed: fill or exact",
  },
  GROUPAGG_DIFFERENT_TABLES: {
    ru: "groupagg: key и value — из РАЗНЫХ таблиц",
    en: "groupagg: key and value are from DIFFERENT tables",
  },

  // ============================================================
  // STATISTICAL (sum / avg / min / max / median / std)
  // ============================================================
  STAT_BAD_SYNTAX: {
    ru: "{name}: неверный синтаксис. Ожидается {name}(срез) или {name}(срез, by m[:, \"X\"])",
    en: "{name}: bad syntax. Expected {name}(slice) or {name}(slice, by m[:, \"X\"])",
  },
  STAT_BAD_DATA: {
    ru: "{name}: первый аргумент — срез m[:, \"X\"]",
    en: "{name}: first argument must be a slice m[:, \"X\"]",
  },
  STAT_BAD_BY: {
    ru: "{name}: by требует срез m[:, \"X\"]",
    en: "{name}: by requires a slice m[:, \"X\"]",
  },
  STAT_DIFFERENT_TABLES: {
    ru: "{name}: данные ('{val}') и by ('{cond}') — из РАЗНЫХ таблиц",
    en: "{name}: data ('{val}') and by ('{cond}') are from DIFFERENT tables",
  },

  // ============================================================
  // RANDOM
  // ============================================================
  RANDOM_RANGE: {
    ru:
      "random: неверные аргументы.\n" +
      "\n" +
      "  Допустимо:\n" +
      "    random()                 — 0..1 (дробное)\n" +
      "    random(n)                — целое 0..n\n" +
      "    random(min, max)         — целое min..max (если оба целые)\n" +
      "                               или дробное (если хоть один дробный)\n" +
      "    random(min, max, digits) — дробное с N цифрами после точки\n" +
      "\n" +
      "  Примеры:\n" +
      "    a = random(1, 100)        — целое 1..100\n" +
      "    b = random(1, 10, 1)      — дробное 1..10, 1 цифра после точки\n" +
      "    c = random(1.5, 5.9, 2)   — дробное 1.5..5.9, 2 цифры после точки\n" +
      "\n" +
      "  Алиас: случ(...) — то же самое.\n" +
      "\n" +
      "  ВАЖНО: синтаксис random(1:100) НЕ поддерживается парсером.\n" +
      "  Диапазон передаётся ДВУМЯ аргументами: random(1, 100).",
    en:
      "random: bad arguments.\n" +
      "\n" +
      "  Allowed:\n" +
      "    random()                 — 0..1 (decimal)\n" +
      "    random(n)                — integer 0..n\n" +
      "    random(min, max)         — integer min..max (if both are integers)\n" +
      "                               or decimal (if at least one is fractional)\n" +
      "    random(min, max, digits) — decimal with N digits after the point\n" +
      "\n" +
      "  Examples:\n" +
      "    a = random(1, 100)        — integer 1..100\n" +
      "    b = random(1, 10, 1)      — decimal 1..10, 1 digit after the point\n" +
      "    c = random(1.5, 5.9, 2)   — decimal 1.5..5.9, 2 digits after the point\n" +
      "\n" +
      "  Alias: случ(...) — same thing.\n" +
      "\n" +
      "  IMPORTANT: the syntax random(1:100) is NOT supported by the parser.\n" +
      "  The range is passed as TWO arguments: random(1, 100).",
  },

  // ============================================================
  // TYPES (frac)
  // ============================================================
  FRAC_BAD_SYNTAX: {
    ru: "frac: нужно 1 или 2 аргумента — frac(x) или frac(x, N)",
    en: "frac: 1 or 2 arguments required — frac(x) or frac(x, N)",
  },
  FRAC_BAD_DIGITS: {
    ru: "frac: N должно быть целым числом ≥ 0",
    en: "frac: N must be an integer ≥ 0",
  },

  // ============================================================
  // LEN
  // ============================================================
  LEN_BAD_SYNTAX: {
    ru: "len: нужно ровно 1 аргумент",
    en: "len: exactly 1 argument is required",
  },
  LEN_MATRIX: {
    ru: "len: нельзя применить к матрице.\n\n  Используйте:\n    lenrow(m) — количество строк\n    lencol(m) — количество столбцов\n\n  Или примените len к конкретной ячейке:\n    len(m[1, 1])",
    en: "len: cannot be applied to a matrix.\n\n  Use:\n    lenrow(m) — number of rows\n    lencol(m) — number of columns\n\n  Or apply len to a specific cell:\n    len(m[1, 1])",
  },
  LEN_LIST: {
    ru: "len: нельзя применить к списку (вектору).\n\n  Список — это результат среза, например m[:, \"Имя\"].\n  Используйте lenrow(...) или lencol(...) для матриц,\n  либо примените len к конкретной ячейке: len(m[1, 1])",
    en: "len: cannot be applied to a list (vector).\n\n  A list is the result of a slice, e.g. m[:, \"Name\"].\n  Use lenrow(...) or lencol(...) for matrices,\n  or apply len to a specific cell: len(m[1, 1])",
  },

  // ============================================================
  // STR (конкатенация как строк)
  // ============================================================
  STR_ONE_ARG: {
    ru: "str: нужно ровно 1 аргумент.\n\n  Пример:\n    s = str(3) & str(5)   → \"35\"\n    s = \"a\" & 3          → \"a3\"",
    en: "str: exactly 1 argument is required.\n\n  Example:\n    s = str(3) & str(5)   → \"35\"\n    s = \"a\" & 3          → \"a3\"",
  },
};

let _errLang = "ru";

function setErrorLang(lang) {
  _errLang = lang === "en" ? "en" : "ru";
}

function getErrorLang() {
  return _errLang;
}

function _format(tpl, params) {
  if (!params) return tpl;
  return tpl.replace(/\{(\w+)\}/g, (_, k) =>
    params[k] !== undefined ? String(params[k]) : `{${k}}`
  );
}

function trError(code, params) {
  const entry = SCRIPTAR_ERRORS[code];
  if (!entry) {
    return `[${code}]`;
  }
  const ru = _format(entry.ru, params);
  const en = _format(entry.en, params);
  return _formatBilingual(ru, en);
}

function _formatBilingual(ru, en) {
  return `${en}  /  ${ru}`;
}

class ScriptArError extends Error {
  constructor(code, params, line) {
    super(trError(code, params));
    this.name = "ScriptArError";
    this.code = code;
    this.params = params || {};
    this.line = line ?? null;
  }

  toString() {
    const msg = this.message;
    const isEn = getErrorLang() === "en";
    const prefix = this.line
      ? (isEn ? `Error on line ${this.line}: ` : `Ошибка в строке ${this.line}: `)
      : (isEn ? `Error: ` : `Ошибка: `);
    return prefix + msg;
  }
}