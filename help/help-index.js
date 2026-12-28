// help/help-index.js — карта «функция → файл справки» + краткое описание

window.SCRIPTAR_HELP_INDEX = {
  groups: [
    {
      title: { ru: "Базовое", en: "Basics" },
      items: [
        { fn: "print",     file: "print.html", short: { ru: "Вывести значение в консоль", en: "Print a value to the console" } },
        { fn: "println",   file: "print.html", short: { ru: "Вывести значение и перейти на новую строку", en: "Print a value and move to a new line" } },
        { fn: "printshow", file: "print.html", short: { ru: "Показать таблицу в отдельном окне", en: "Show a table in a separate window" } }
      ]
    },
    {
      title: { ru: "Срезы столбцов", en: "Column slices" },
      items: [
        { fn: "column", file: "slices.html", anchor: "column",
          short: { ru: "Срез столбца по имени/номеру: m[column \"Отдел\"]",
                   en: "Column slice by name/number: m[column \"Dept\"]" } },
        { fn: ":",      file: "slices.html", anchor: "classic",
          short: { ru: "Классический срез: m[:, \"Отдел\"]",
                   en: "Classic slice: m[:, \"Dept\"]" } }
      ]
    },
    {
      title: { ru: "Условные выражения", en: "Conditional expressions" },
      items: [
        { fn: "case", file: "case.html", anchor: "ru",
          short: { ru: "Условное выражение (поэлементно): case(x, when == 1 then \"A\", else \"B\")",
                   en: "Conditional expression (element-wise): case(x, when == 1 then \"A\", else \"B\")" } }
      ]
    },
    {
      title: { ru: "Управляющие конструкции", en: "Control Flow" },
      items: [
        { fn: "if",    file: "control_flow.html", anchor: "if",    short: { ru: "Условный оператор (ветвление)", en: "Conditional statement (branching)" } },
        { fn: "while", file: "control_flow.html", anchor: "while", short: { ru: "Цикл с условием", en: "Conditional loop" } },
        { fn: "for",   file: "control_flow.html", anchor: "for",   short: { ru: "Цикл со счётчиком", en: "Counter-based loop" } },
        { fn: "break", file: "control_flow.html", anchor: "break", short: { ru: "Прервать цикл досрочно", en: "Break the loop early" } }
      ]
    },
    {
      title: { ru: "Статистика", en: "Statistics" },
      items: [
        { fn: "sum",    file: "statistical/sum.html",    short: { ru: "Сумма чисел в столбце или векторе", en: "Sum of numbers in a column or vector" } },
        { fn: "avg",    file: "statistical/avg.html",    short: { ru: "Среднее арифметическое", en: "Arithmetic mean" } },
        { fn: "min",    file: "statistical/min.html",    short: { ru: "Минимальное значение", en: "Minimum value" } },
        { fn: "max",    file: "statistical/max.html",    short: { ru: "Максимальное значение", en: "Maximum value" } },
        { fn: "count",  file: "statistical/count.html",  short: { ru: "Количество непустых ячеек", en: "Count of non-empty cells" } },
        { fn: "median", file: "statistical/median.html", short: { ru: "Медиана числового столбца", en: "Median of a numeric column" } },
        { fn: "std",    file: "statistical/std.html",    short: { ru: "Стандартное отклонение", en: "Standard deviation" } }
      ]
    },
    {
      title: { ru: "Случайные числа", en: "Random numbers" },
      items: [
        { fn: "random", file: "random.html",
          short: { ru: "Случайное число: целое в диапазоне или дробное с N цифрами после точки",
                   en: "Random number: integer in a range or decimal with N digits after the point" } },
        { fn: "случ", file: "random.html",
          short: { ru: "Алиас random (русское название)",
                   en: "Alias of random (Russian name)" } }
      ]
    },
    {
      title: { ru: "Размеры", en: "Sizes" },
      items: [
        { fn: "lenrow", file: "size.html", anchor: "lenrow", short: { ru: "Количество строк в матрице", en: "Number of rows in a matrix" } },
        { fn: "lencol", file: "size.html", anchor: "lencol", short: { ru: "Количество столбцов в матрице", en: "Number of columns in a matrix" } }
      ]
    },
    {
      title: { ru: "Фильтрация и сортировка", en: "Filtering & Sorting" },
      items: [
        { fn: "filterif", file: "filterif.html", short: { ru: "Оставить только строки, подходящие под условие", en: "Keep only rows that satisfy a condition" } },
        { fn: "deleteif", file: "deleteif.html", short: { ru: "Удалить строки, подходящие под условие", en: "Delete rows that satisfy a condition" } },
        { fn: "insertif", file: "insertif.html", short: { ru: "Вставить пустые строки по условию", en: "Insert empty rows by condition" } },
        { fn: "sort",     file: "sort.html",     short: { ru: "Отсортировать столбец по возрастанию/убыванию", en: "Sort a column ascending/descending" } },
        { fn: "find",     file: "find.html",     short: { ru: "Найти координаты строк/столбцов по условию", en: "Find row/column coordinates by condition" } },
        { fn: "vlookup",  file: "vlookup.html",  short: { ru: "Найти значение в справочнике по ключу", en: "Look up a value in a reference table by key" } }
      ]
    },
    {
      title: { ru: "Условные агрегаты", en: "Conditional aggregates" },
      items: [
        { fn: "sumif",         file: "aggregates/sumif.html",         short: { ru: "Сумма по условию", en: "Sum by condition" } },
        { fn: "countif",       file: "aggregates/countif.html",       short: { ru: "Количество по условию", en: "Count by condition" } },
        { fn: "avgif",         file: "aggregates/avgif.html",         short: { ru: "Среднее по условию", en: "Average by condition" } },
        { fn: "minif",         file: "aggregates/minif.html",         short: { ru: "Минимум по условию", en: "Minimum by condition" } },
        { fn: "maxif",         file: "aggregates/maxif.html",         short: { ru: "Максимум по условию", en: "Maximum by condition" } },
        { fn: "medianif",      file: "aggregates/medianif.html",      short: { ru: "Медиана по условию", en: "Median by condition" } },
        { fn: "countuniqueif", file: "aggregates/countuniqueif.html", short: { ru: "Уникальные значения по условию", en: "Unique values by condition" } },
        { fn: "sumproduct",    file: "aggregates/sumproduct.html",    short: { ru: "Сумма произведений столбцов", en: "Sum of products of columns" } }
      ]
    },
    {
      title: { ru: "Строки", en: "Strings" },
      items: [
        { fn: "len",             file: "strings/len.html",            short: { ru: "Длина значения: строки, числа, None", en: "Length of a value: string, number, None" } },
        { fn: "trim",            file: "strings/trim.html",            short: { ru: "Убрать пробелы по краям", en: "Trim spaces on both sides" } },
        { fn: "trimleft",        file: "strings/trimleft.html",        short: { ru: "Убрать пробелы слева", en: "Trim spaces on the left" } },
        { fn: "trimright",       file: "strings/trimright.html",       short: { ru: "Убрать пробелы справа", en: "Trim spaces on the right" } },
        { fn: "split",           file: "strings/split.html",           short: { ru: "Разбить строку по разделителю", en: "Split a string by a delimiter" } },
        { fn: "joinvector",      file: "strings/joinvector.html",      short: { ru: "Склеить вектор в строку", en: "Join a vector into a string" } },
        { fn: "replacetext",     file: "strings/replacetext.html",     short: { ru: "Заменить подстроку", en: "Replace a substring" } },
        { fn: "deletetextleft",  file: "strings/deletetextleft.html",  short: { ru: "Удалить N символов слева", en: "Delete N characters on the left" } },
        { fn: "deletetextright", file: "strings/deletetextright.html", short: { ru: "Удалить N символов справа", en: "Delete N characters on the right" } },
        { fn: "clean",           file: "strings/clean.html",           short: { ru: "Очистить текст (только цифры/буквы)", en: "Clean text (digits/letters only)" } }
      ]
    },
    {
      title: { ru: "Типы и None", en: "Types & None" },
      items: [
        { fn: "type",         file: "types.html", anchor: "type",         short: { ru: "Узнать тип значения", en: "Get the type of a value" } },
        { fn: "isnone",       file: "types.html", anchor: "isnone",       short: { ru: "Проверка на пустоту (None)", en: "Check for None" } },
        { fn: "is_number",    file: "types.html", anchor: "checks",       short: { ru: "Является ли значение числом", en: "Whether the value is a number" } },
        { fn: "is_integer",   file: "types.html", anchor: "checks",       short: { ru: "Является ли значение целым", en: "Whether the value is an integer" } },
        { fn: "is_float",     file: "types.html", anchor: "checks",       short: { ru: "Является ли значение дробным", en: "Whether the value is a float" } },
        { fn: "is_string",    file: "types.html", anchor: "checks",       short: { ru: "Является ли значение текстом", en: "Whether the value is a string" } },
        { fn: "is_boolean",   file: "types.html", anchor: "checks",       short: { ru: "Является ли значение логическим", en: "Whether the value is a boolean" } },
        { fn: "fillna",       file: "types.html", anchor: "fillna",       short: { ru: "Заменить пустые значения на указанное", en: "Replace None values with a given value" } },
        { fn: "dropna",       file: "types.html", anchor: "dropna",       short: { ru: "Удалить строки с пустыми значениями", en: "Drop rows with None values" } },
        { fn: "coalesce",     file: "types.html", anchor: "coalesce",     short: { ru: "Первое непустое значение из списка", en: "First non-None value from a list" } },
        { fn: "noneif",       file: "types.html", anchor: "noneif",       short: { ru: "Заменить на None при условии", en: "Return None if condition is true" } },
        { fn: "to_string",    file: "types.html", anchor: "to_string",    short: { ru: "Преобразовать в текст", en: "Convert to string" } },
        { fn: "to_number",    file: "types.html", anchor: "to_number",    short: { ru: "Преобразовать в число", en: "Convert to number" } },
        { fn: "frac",         file: "types.html", anchor: "frac",         short: { ru: "Дробная часть числа как целое: frac(3.1458) → 1458", en: "Fractional part as an integer: frac(3.1458) → 1458" } },
        { fn: "str",          file: "str.html",
          short: { ru: "Преобразовать значение в строку: str(3) → \"3\"",
                   en: "Convert a value to a string: str(3) → \"3\"" } },
        { fn: "&",            file: "amp.html",
          short: { ru: "Склеить значения как строки: \"a\" & 3 → \"a3\"",
                   en: "Concatenate values as strings: \"a\" & 3 → \"a3\"" } }
      ]
    },
    {
      title: { ru: "Таблицы", en: "Tables" },
      items: [
        { fn: "m[...]",    file: "matrix_direct.html", anchor: "ru",
          short: { ru: "Изменение таблицы без функций: ячейка, строка, столбец, расширение",
                   en: "Changing a table without functions: cell, row, column, growth" } },
        { fn: "addcolumn", file: "addcolumn.html", short: { ru: "Добавить новый столбец", en: "Add a new column" } },
        { fn: "addrows",   file: "matrix_ops.html", anchor: "addrows", short: { ru: "Добавить пустые строки", en: "Add empty rows" } },
        { fn: "transpose", file: "transpose.html", short: { ru: "Транспонировать таблицу", en: "Transpose a table" } },
        { fn: "filldown",  file: "filldown.html", short: { ru: "Заполнить пустые ячейки значением сверху", en: "Fill empty cells from the cell above" } },
        { fn: "append",    file: "append.html", short: { ru: "Добавить строку в конец", en: "Append a row" } },
        { fn: "insert",    file: "insert.html", short: { ru: "Вставить пустую строку/столбец", en: "Insert an empty row/column" } },
        { fn: "delete",    file: "delete.html", short: { ru: "Удалить строку или столбец", en: "Delete a row or column" } },
        { fn: "copy",      file: "copy.html", short: { ru: "Копировать строку/столбец", en: "Copy a row/column" } },
        { fn: "move",      file: "move.html", short: { ru: "Переместить строку/столбец", en: "Move a row/column" } }
      ]
    },
    {
      title: { ru: "Группировка", en: "Grouping" },
      items: [
        { fn: "groupby",  file: "groupby.html",  short: { ru: "Группировка с агрегатами", en: "Group by with aggregates" } },
        { fn: "groupagg", file: "groupagg.html", short: { ru: "Блочная агрегация (итоги под группами)", en: "Block aggregation (subtotals under groups)" } },
        { fn: "pivot",    file: "pivot.html",    short: { ru: "Сводная таблица", en: "Pivot table" } },
        { fn: "unpivot",  file: "pivot.html",    short: { ru: "Обратная сводная (широкая → длинная)", en: "Unpivot (wide → long)" } }
      ]
    },
    {
      title: { ru: "Дубликаты", en: "Duplicates" },
      items: [
        { fn: "unique",          file: "unique.html",          short: { ru: "Оставить только уникальные строки", en: "Keep only unique rows" } },
        { fn: "countdistinct",   file: "countdistinct.html",   short: { ru: "Количество уникальных значений", en: "Count of unique values" } },
        { fn: "valuecounts",     file: "valuecounts.html",     short: { ru: "Частота каждого значения", en: "Frequency of each value" } },
        { fn: "deleteduplicate", file: "deleteduplicate.html", short: { ru: "Удалить дубликаты строк", en: "Delete duplicate rows" } }
      ]
    },
    {
      title: { ru: "Аналитика", en: "Analytics" },
      items: [
        { fn: "abc",       file: "analytics.html", short: { ru: "ABC-анализ (группы A/B/C)", en: "ABC analysis (A/B/C groups)" } },
        { fn: "percentof", file: "analytics.html", short: { ru: "Доля в процентах от суммы", en: "Percentage of total" } },
        { fn: "anomaly",   file: "analytics.html", short: { ru: "Поиск аномалий (выбросов)", en: "Anomaly detection" } }
      ]
    },
    {
      title: { ru: "Оконные функции", en: "Window functions" },
      items: [
        { fn: "rownumber",   file: "window/rownumber.html",   short: { ru: "Номер строки внутри группы", en: "Row number within a group" } },
        { fn: "rank",        file: "window/rank.html",        short: { ru: "Ранг с пропусками", en: "Rank with gaps" } },
        { fn: "denserank",   file: "window/denserank.html",   short: { ru: "Плотный ранг (без пропусков)", en: "Dense rank (no gaps)" } },
        { fn: "percentrank", file: "window/percentrank.html", short: { ru: "Процентильный ранг", en: "Percentile rank" } },
        { fn: "cumedist",    file: "window/cumedist.html",    short: { ru: "Накопленное распределение", en: "Cumulative distribution" } },
        { fn: "ntile",       file: "window/ntile.html",       short: { ru: "Разбить на N равных групп", en: "Split into N equal groups" } },
        { fn: "lag",         file: "window/lag.html",         short: { ru: "Предыдущее значение", en: "Previous value" } },
        { fn: "lead",        file: "window/lead.html",        short: { ru: "Следующее значение", en: "Next value" } },
        { fn: "firstvalue",  file: "window/firstvalue.html",  short: { ru: "Первое значение в группе", en: "First value in a group" } },
        { fn: "lastvalue",   file: "window/lastvalue.html",   short: { ru: "Последнее значение в группе", en: "Last value in a group" } },
        { fn: "nthvalue",    file: "window/nthvalue.html",    short: { ru: "N-ное значение в группе", en: "N-th value in a group" } },
        { fn: "winsum",      file: "window/winsum.html",      short: { ru: "Накопительная сумма", en: "Running sum" } },
        { fn: "winavg",      file: "window/winavg.html",      short: { ru: "Накопительное среднее", en: "Running average" } },
        { fn: "wincount",    file: "window/wincount.html",    short: { ru: "Накопительный счётчик", en: "Running count" } },
        { fn: "winmin",      file: "window/winmin.html",      short: { ru: "Накопительный минимум", en: "Running minimum" } },
        { fn: "winmax",      file: "window/winmax.html",      short: { ru: "Накопительный максимум", en: "Running maximum" } },
        { fn: "winmedian",   file: "window/winmedian.html",   short: { ru: "Накопительная медиана", en: "Running median" } },
        { fn: "winstdev",    file: "window/winstdev.html",    short: { ru: "Накопительное отклонение", en: "Running standard deviation" } },
        { fn: "qualify",     file: "window/qualify.html",     short: { ru: "Фильтр по результату окна", en: "Filter by window result" } }
      ]
    },
    {
      title: { ru: "Объединение", en: "Joins" },
      items: [
        { fn: "join",      file: "join.html", short: { ru: "Соединить две таблицы по ключу", en: "Join two tables by key" } },
        { fn: "joinarray", file: "joinarray.html", short: { ru: "Простое склеивание таблиц", en: "Simple concatenation of tables" } }
      ]
    },
    {
      title: { ru: "Даты", en: "Dates" },
      items: [
        { fn: "filterdate", file: "filterdate.html",
          short: { ru: "Фильтр строк по диапазону дат: filterdate(m[:, \"Date\"], \"DD.MM.YYYY\", \"01.01.2024\", \"31.12.2024\")",
                   en: "Filter rows by date range: filterdate(m[:, \"Date\"], \"DD.MM.YYYY\", \"01.01.2024\", \"31.12.2024\")" } },
        { fn: "datefilter", file: "filterdate.html",
          short: { ru: "Алиас filterdate", en: "Alias of filterdate" } },
        { fn: "фильтрдат",  file: "filterdate.html",
          short: { ru: "Алиас filterdate (русское название)", en: "Alias of filterdate (Russian name)" } },
        { fn: "datenow",      file: "dates/datenow.html",      short: { ru: "Текущая дата", en: "Current date" } },
        { fn: "timenow",      file: "dates/timenow.html",      short: { ru: "Текущее время", en: "Current time" } },
        { fn: "timestamp",    file: "dates/timestamp.html",    short: { ru: "Текущая дата и время", en: "Current date and time" } },
        { fn: "date",         file: "dates/date.html",         short: { ru: "Конвертировать формат даты", en: "Convert a date format" } },
        { fn: "datediff",     file: "dates/datediff.html",     short: { ru: "Разница между датами", en: "Difference between dates" } },
        { fn: "age",          file: "dates/age.html",          short: { ru: "Возраст (годы/месяцы/дни)", en: "Age (years/months/days)" } },
        { fn: "year",         file: "dates/year.html",         short: { ru: "Извлечь год", en: "Extract year" } },
        { fn: "month",        file: "dates/month.html",        short: { ru: "Извлечь месяц", en: "Extract month" } },
        { fn: "day",          file: "dates/day.html",          short: { ru: "Извлечь день", en: "Extract day" } },
        { fn: "quarter",      file: "dates/quarter.html",      short: { ru: "Извлечь квартал", en: "Extract quarter" } },
        { fn: "weekday",      file: "dates/weekday.html",      short: { ru: "День недели (1–7)", en: "Weekday (1–7)" } },
        { fn: "weekdayname",  file: "dates/weekdayname.html",  short: { ru: "Название дня недели", en: "Weekday name" } },
        { fn: "monthname",    file: "dates/monthname.html",    short: { ru: "Название месяца", en: "Month name" } },
        { fn: "adddays",      file: "dates/adddays.html",      short: { ru: "Прибавить дни", en: "Add days" } },
        { fn: "addmonths",    file: "dates/addmonths.html",    short: { ru: "Прибавить месяцы", en: "Add months" } },
        { fn: "addyears",     file: "dates/addyears.html",     short: { ru: "Прибавить годы", en: "Add years" } },
        { fn: "datetrunc",    file: "dates/datetrunc.html",    short: { ru: "Округлить дату (до дня/месяца/года)", en: "Truncate a date (to day/month/year)" } },
        { fn: "hour",         file: "dates/hour.html",         short: { ru: "Извлечь часы", en: "Extract hours" } },
        { fn: "minute",       file: "dates/minute.html",       short: { ru: "Извлечь минуты", en: "Extract minutes" } },
        { fn: "second",       file: "dates/second.html",       short: { ru: "Извлечь секунды", en: "Extract seconds" } },
        { fn: "ampm",         file: "dates/ampm.html",         short: { ru: "AM/PM", en: "AM/PM" } },
        { fn: "is_pm",        file: "dates/is_pm.html",        short: { ru: "После полудня?", en: "Is PM?" } },
        { fn: "addhours",     file: "dates/addhours.html",     short: { ru: "Прибавить часы", en: "Add hours" } },
        { fn: "addminutes",   file: "dates/addminutes.html",   short: { ru: "Прибавить минуты", en: "Add minutes" } },
        { fn: "addseconds",   file: "dates/addseconds.html",   short: { ru: "Прибавить секунды", en: "Add seconds" } },
        { fn: "timetrunc",    file: "dates/timetrunc.html",    short: { ru: "Округлить время", en: "Truncate time" } },
        { fn: "time",         file: "dates/time.html",         short: { ru: "Конвертировать формат времени", en: "Convert a time format" } },
        { fn: "is_valid_time",file: "dates/is_valid_time.html",short: { ru: "Проверить, является ли строка временем", en: "Check if a string is a valid time" } },
        { fn: "calendar",     file: "dates/calendar.html",     short: { ru: "Календарь на месяц", en: "Calendar for a month" } },
        { fn: "calendarpro",  file: "dates/calendarpro.html",  short: { ru: "Календарь с выходными/праздниками", en: "Calendar with weekends/holidays" } }
      ]
    },
    {
      title: { ru: "Работа с файлами", en: "Working with files" },
      items: [
        { fn: "openexcel",     file: "files_open.html", anchor: "openexcel",
          short: { ru: "Открыть Excel: диалог файла → выбор листа / all / имя / номер",
                   en: "Open Excel: file picker → sheet picker / all / name / number" } },
        { fn: "openexcelbook", file: "files_open.html", anchor: "openexcelbook",
          short: { ru: "Открыть Excel и создать sheet_1, sheet_2, … (с печатью сводки)",
                   en: "Open Excel and create sheet_1, sheet_2, … (with summary printed)" } },
        { fn: "excelsheets",   file: "files_open.html", anchor: "excelsheets",
          short: { ru: "Список листов в Excel-книге (через диалог)",
                   en: "List of sheets in an Excel workbook (via dialog)" } },
        { fn: "opencsv",       file: "files_open.html", anchor: "opencsv",
          short: { ru: "Открыть CSV (через диалог)",
                   en: "Open CSV (via dialog)" } },
        { fn: "opentxt",       file: "files_open.html", anchor: "opentxt",
          short: { ru: "Открыть TXT (через диалог)",
                   en: "Open TXT (via dialog)" } },
        { fn: "opensqlite",    file: "files_open.html", anchor: "opensqlite",
          short: { ru: "Открыть SQLite (через диалог)",
                   en: "Open SQLite (via dialog)" } },
        { fn: "saveexcel",     file: "files_save.html", anchor: "saveexcel",
          short: { ru: "Скачать .xlsx с листами по порядку: saveexcel(m1, m2, …)",
                   en: "Download .xlsx with sheets in order: saveexcel(m1, m2, …)" } },
        { fn: "savecsv",       file: "files_save.html",
          short: { ru: "Сохранить в CSV (скачать)",
                   en: "Save to CSV (download)" } },
        { fn: "savetxt",       file: "files_save.html",
          short: { ru: "Сохранить в TXT (скачать)",
                   en: "Save to TXT (download)" } },
        { fn: "savesqlite",    file: "files_save.html",
          short: { ru: "Сохранить в SQLite (скачать)",
                   en: "Save to SQLite (download)" } }
      ]
    },
    {
      title: { ru: "Графики", en: "Charts" },
      items: [
        { fn: "chart", file: "chart.html", short: { ru: "Построить график (Plotly): bar, line, pie, hist, scatter, box", en: "Build a chart (Plotly): bar, line, pie, hist, scatter, box" } }
      ]
    }
  ]
};